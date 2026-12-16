/**
 * AUTHENTICATION & USER MANAGEMENT
 * Quản lý Đăng nhập, Đăng ký và Tài khoản Khách (Guest Account)
 */

const USERS_KEY = 'quiz_registered_users';
const CURRENT_USER_KEY = 'quiz_current_session';

const DEFAULT_AVATARS = ['🦁', '🐯', '🦊', '🐻', '🐼', '🚀', '⚡', '👑', '🎯', '🐧', '☁️', '🔥', '🦄', '🦅'];

let authListeners = new Set();

function notifyAuthChange(user) {
  authListeners.forEach(cb => {
    try {
      cb(user);
    } catch (e) {
      console.error('Error in auth listener:', e);
    }
  });
}

export function onAuthChange(callback) {
  authListeners.add(callback);
  return () => authListeners.delete(callback);
}

export function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveRegisteredUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (e) {}
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {}

  // Nếu chưa có, kiểm tra tên cũ trong localStorage hoặc tạo tài khoản khách
  let fallbackName = 'Khách';
  try {
    const oldName = localStorage.getItem('quiz_player_name');
    if (oldName && oldName.trim()) {
      fallbackName = oldName.trim();
    } else {
      fallbackName = `Khách #${Math.floor(1000 + Math.random() * 9000)}`;
    }
  } catch (e) {
    fallbackName = `Khách #${Math.floor(1000 + Math.random() * 9000)}`;
  }

  const guest = {
    id: 'guest_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    username: fallbackName.toLowerCase().replace(/\s+/g, '_'),
    displayName: fallbackName,
    avatar: '🦁',
    isGuest: true,
    createdAt: Date.now(),
    stats: {
      soloWins: 0,
      examsTaken: 0,
      totalScore: 0
    }
  };

  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(guest));
  } catch (e) {}

  return guest;
}

export function setCurrentUser(user) {
  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    if (user.displayName) {
      localStorage.setItem('quiz_player_name', user.displayName);
    }
  } catch (e) {}
  notifyAuthChange(user);
}

export function login(username, password) {
  const cleanUsername = username.trim().toLowerCase();
  const cleanPassword = password.trim();

  if (!cleanUsername || !cleanPassword) {
    return { success: false, error: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!' };
  }

  const users = getRegisteredUsers();
  const user = users.find(u => u.username.toLowerCase() === cleanUsername);

  if (!user) {
    return { success: false, error: 'Tài khoản không tồn tại! Bạn có thể Đăng ký mới hoặc Tạo tài khoản khách.' };
  }

  if (user.password !== cleanPassword) {
    return { success: false, error: 'Mật khẩu không chính xác, vui lòng kiểm tra lại!' };
  }

  const sessionUser = {
    id: user.id,
    username: user.username,
    displayName: user.displayName || user.username,
    avatar: user.avatar || '🦁',
    isGuest: false,
    createdAt: user.createdAt,
    stats: user.stats || { soloWins: 0, examsTaken: 0, totalScore: 0 }
  };

  setCurrentUser(sessionUser);
  return { success: true, user: sessionUser };
}

export function register(username, password, displayName, avatar = '🦁') {
  const cleanUsername = username.trim().toLowerCase();
  const cleanPassword = password.trim();
  const cleanDisplayName = (displayName || username).trim();

  if (!cleanUsername || cleanUsername.length < 3) {
    return { success: false, error: 'Tên đăng nhập phải có ít nhất 3 ký tự!' };
  }

  if (!cleanPassword || cleanPassword.length < 4) {
    return { success: false, error: 'Mật khẩu phải có ít nhất 4 ký tự!' };
  }

  const users = getRegisteredUsers();
  if (users.some(u => u.username.toLowerCase() === cleanUsername)) {
    return { success: false, error: 'Tên đăng nhập này đã được sử dụng! Vui lòng chọn tên khác.' };
  }

  const newUser = {
    id: 'user_' + Date.now(),
    username: cleanUsername,
    password: cleanPassword,
    displayName: cleanDisplayName,
    avatar: avatar || '🦁',
    isGuest: false,
    createdAt: Date.now(),
    stats: {
      soloWins: 0,
      examsTaken: 0,
      totalScore: 0
    }
  };

  users.push(newUser);
  saveRegisteredUsers(users);

  const sessionUser = {
    id: newUser.id,
    username: newUser.username,
    displayName: newUser.displayName,
    avatar: newUser.avatar,
    isGuest: false,
    createdAt: newUser.createdAt,
    stats: newUser.stats
  };

  setCurrentUser(sessionUser);
  return { success: true, user: sessionUser };
}

export function createGuestUser(customName = null, customAvatar = null) {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const name = customName && customName.trim() ? customName.trim() : `Khách #${randomNum}`;
  const avatar = customAvatar || DEFAULT_AVATARS[Math.floor(Math.random() * DEFAULT_AVATARS.length)];

  const guest = {
    id: 'guest_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    username: `guest_${randomNum}`,
    displayName: name,
    avatar: avatar,
    isGuest: true,
    createdAt: Date.now(),
    stats: {
      soloWins: 0,
      examsTaken: 0,
      totalScore: 0
    }
  };

  setCurrentUser(guest);
  return { success: true, user: guest };
}

export function logout() {
  const newGuest = createGuestUser();
  return newGuest.user;
}

export function updateProfile(updates = {}) {
  const current = getCurrentUser();
  const updated = {
    ...current,
    ...updates
  };

  if (!updated.isGuest) {
    const users = getRegisteredUsers();
    const idx = users.findIndex(u => u.id === updated.id);
    if (idx !== -1) {
      users[idx] = {
        ...users[idx],
        displayName: updated.displayName,
        avatar: updated.avatar
      };
      saveRegisteredUsers(users);
    }
  }

  setCurrentUser(updated);
  return updated;
}
