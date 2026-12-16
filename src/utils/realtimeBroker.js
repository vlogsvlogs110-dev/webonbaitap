/**
 * REALTIME BROKER POOL & FAILOVER MANAGER
 * Cung cấp kết nối WebSocket MQTT bảo mật đa tầng, tối ưu cho mạng 4G/5G và Wi-Fi khác mạng tại Việt Nam.
 * 
 * Ưu tiên:
 * 1. EMQX Asia (wss://broker-cn.emqx.io:8084/mqtt) - Ping cực thấp tại VN (~60-150ms), cổng 8084 không bị nhà mạng 4G chặn.
 * 2. EMQX Global (wss://broker.emqx.io:8084/mqtt) - Cụm dự phòng quốc tế.
 * 3. HiveMQ Public (wss://broker.hivemq.com:8884/mqtt) - Cụm dự phòng thứ 3.
 */

import mqtt from 'mqtt';

export const BROKER_POOL = [
  {
    id: 'emqx-asia',
    name: 'EMQX Asia (Tối ưu 4G/VN)',
    url: 'wss://broker-cn.emqx.io:8084/mqtt',
    port: 8084,
    region: 'Asia (Hong Kong / Singapore)'
  },
  {
    id: 'emqx-global',
    name: 'EMQX Global',
    url: 'wss://broker.emqx.io:8084/mqtt',
    port: 8084,
    region: 'Global CDN'
  },
  {
    id: 'hivemq-cloud',
    name: 'HiveMQ Public Cloud',
    url: 'wss://broker.hivemq.com:8884/mqtt',
    port: 8884,
    region: 'Europe / Frankfurt'
  }
];

class RealtimeBrokerStatusEmitter {
  constructor() {
    this.status = {
      state: 'idle', // 'idle' | 'connecting' | 'connected' | 'reconnecting' | 'error'
      activeBroker: BROKER_POOL[0],
      latency: null,
      error: null,
      lastConnectedAt: null
    };
    this.listeners = new Set();
  }

  get current() {
    return { ...this.status };
  }

  update(partial) {
    this.status = { ...this.status, ...partial };
    this.listeners.forEach(cb => {
      try { cb(this.current); } catch (e) {}
    });
  }

  subscribe(callback) {
    this.listeners.add(callback);
    callback(this.current);
    return () => this.listeners.delete(callback);
  }
}

export const realtimeBrokerStatus = new RealtimeBrokerStatusEmitter();

/**
 * Tạo một MQTT client có khả năng tự động chuyển cụm máy chủ (Failover)
 * nếu cụm hiện tại bị chặn bởi mạng 4G hoặc gặp sự cố quá tải.
 */
export function createResilientMqttClient(baseClientId, options = {}) {
  let currentBrokerIndex = 0;
  let client = null;
  let isExplicitlyClosed = false;
  let connectTimeoutTimer = null;
  let connectStartTime = Date.now();
  
  const subscribedTopics = new Set();
  const eventListeners = new Map(); // event -> Set of callbacks

  function trigger(event, ...args) {
    const list = eventListeners.get(event);
    if (list) {
      list.forEach(cb => {
        try { cb(...args); } catch (e) {
          console.error(`Error in resilient client listener [${event}]:`, e);
        }
      });
    }
  }

  function attemptConnect() {
    if (isExplicitlyClosed) return;

    const broker = BROKER_POOL[currentBrokerIndex];
    const uniqueClientId = `${baseClientId}_${Math.random().toString(16).slice(2, 8)}`;
    
    realtimeBrokerStatus.update({
      state: 'connecting',
      activeBroker: broker,
      error: null
    });

    connectStartTime = Date.now();

    try {
      if (client) {
        try { client.end(true); } catch (e) {}
        client = null;
      }

      client = mqtt.connect(broker.url, {
        clientId: uniqueClientId,
        clean: true,
        connectTimeout: 4000,
        reconnectPeriod: 3500,
        keepalive: 30,
        ...options.mqttOptions
      });

      // Timeout watchdog: Nếu quá 4.5s chưa connect được, tự động chuyển cụm tiếp theo
      if (connectTimeoutTimer) clearTimeout(connectTimeoutTimer);
      connectTimeoutTimer = setTimeout(() => {
        if (client && !client.connected && !isExplicitlyClosed) {
          console.warn(`[RealtimeBroker] Quá thời gian chờ kết nối tới ${broker.name}. Tự động chuyển cụm dự phòng...`);
          switchToNextBroker();
        }
      }, 4500);

      client.on('connect', (connack) => {
        if (connectTimeoutTimer) clearTimeout(connectTimeoutTimer);
        const latency = Date.now() - connectStartTime;

        realtimeBrokerStatus.update({
          state: 'connected',
          activeBroker: broker,
          latency,
          error: null,
          lastConnectedAt: Date.now()
        });

        // Tự động re-subscribe các topic đã đăng ký
        if (subscribedTopics.size > 0) {
          subscribedTopics.forEach(topic => {
            client.subscribe(topic, (err) => {
              if (err) console.warn(`[RealtimeBroker] Lỗi re-subscribe ${topic}:`, err);
            });
          });
        }

        trigger('connect', { broker, latency, connack });
      });

      client.on('message', (topic, message, packet) => {
        trigger('message', topic, message, packet);
      });

      client.on('error', (err) => {
        console.warn(`[RealtimeBroker] Lỗi từ ${broker.name}:`, err?.message || err);
        realtimeBrokerStatus.update({
          state: 'error',
          error: err?.message || 'Lỗi kết nối'
        });
        trigger('error', err);
      });

      client.on('close', () => {
        if (!isExplicitlyClosed) {
          realtimeBrokerStatus.update({ state: 'reconnecting' });
          trigger('close');
        }
      });

      client.on('reconnect', () => {
        realtimeBrokerStatus.update({ state: 'reconnecting' });
        trigger('reconnect');
      });

    } catch (err) {
      console.error(`[RealtimeBroker] Ngoại lệ kết nối:`, err);
      switchToNextBroker();
    }
  }

  function switchToNextBroker() {
    if (isExplicitlyClosed) return;
    if (connectTimeoutTimer) clearTimeout(connectTimeoutTimer);

    currentBrokerIndex = (currentBrokerIndex + 1) % BROKER_POOL.length;
    const nextBroker = BROKER_POOL[currentBrokerIndex];
    console.info(`[RealtimeBroker] Đang chuyển sang cụm: ${nextBroker.name} (${nextBroker.url})`);
    
    realtimeBrokerStatus.update({
      state: 'connecting',
      activeBroker: nextBroker
    });

    attemptConnect();
  }

  // Khởi động kết nối lần đầu
  attemptConnect();

  // Trả về API proxy tương thích với MQTT client
  return {
    get connected() {
      return !!(client && client.connected);
    },
    get activeBroker() {
      return BROKER_POOL[currentBrokerIndex];
    },

    on(event, callback) {
      if (!eventListeners.has(event)) {
        eventListeners.set(event, new Set());
      }
      eventListeners.get(event).add(callback);
      return this;
    },

    off(event, callback) {
      if (eventListeners.has(event)) {
        eventListeners.get(event).delete(callback);
      }
      return this;
    },

    subscribe(topic, opts, cb) {
      subscribedTopics.add(topic);
      if (client && client.connected) {
        client.subscribe(topic, opts, cb);
      }
      return this;
    },

    unsubscribe(topic, opts, cb) {
      subscribedTopics.delete(topic);
      if (client && client.connected) {
        client.unsubscribe(topic, opts, cb);
      }
      return this;
    },

    publish(topic, message, opts, cb) {
      if (client && client.connected) {
        client.publish(topic, message, opts, cb);
        return true;
      }
      return false;
    },

    switchBroker() {
      switchToNextBroker();
    },

    reconnect() {
      if (client) {
        try { client.reconnect(); } catch (e) {
          attemptConnect();
        }
      } else {
        attemptConnect();
      }
    },

    end(force = false, cb) {
      isExplicitlyClosed = true;
      if (connectTimeoutTimer) clearTimeout(connectTimeoutTimer);
      if (client) {
        try { client.end(force, cb); } catch (e) {}
        client = null;
      }
    }
  };
}
