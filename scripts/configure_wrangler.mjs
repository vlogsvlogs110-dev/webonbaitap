import fs from 'fs';
import path from 'path';

const pokerRoot = 'C:/Users/Trung/Downloads/poker-face-main/poker-face-main';
const wranglerFile = path.join(pokerRoot, 'wrangler.jsonc');

const config = {
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "poker-faces",
  "compatibility_date": "2026-08-25",
  "main": "./worker/index.ts",
  "assets": {
    "not_found_handling": "single-page-application",
    "binding": "ASSETS",
    "run_worker_first": ["/api/*", "/ws/*"]
  },
  "vars": {
    "ENVIRONMENT": "production",
    "APP_ORIGIN": "",
    "SESSION_SECRET": "poker-secret-random-key-trung-2026-super-safe-987654321",
    "TURNSTILE_SITE_KEY": "",
    "TURNSTILE_SECRET": ""
  },
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "poker-faces-db",
      "database_id": "3f775a85-8ef3-4f69-a2fd-b9f0184c3373",
      "migrations_dir": "migrations"
    }
  ],
  "kv_namespaces": [
    {
      "binding": "CONFIG_KV",
      "id": "4f039d962dbc46229b45ddfebd564662"
    }
  ],
  "queues": {
    "producers": [{ "binding": "ARCHIVE_QUEUE", "queue": "poker-faces-archive" }],
    "consumers": [
      {
        "queue": "poker-faces-archive",
        "max_batch_size": 10,
        "max_batch_timeout": 5,
        "max_retries": 5,
        "dead_letter_queue": "poker-faces-archive-dlq"
      }
    ]
  },
  "durable_objects": {
    "bindings": [{ "name": "ROOM", "class_name": "RoomDurableObject" }]
  },
  "migrations": [
    {
      "tag": "v1",
      "new_sqlite_classes": ["RoomDurableObject"]
    }
  ],
  "observability": { "enabled": true }
};

fs.writeFileSync(wranglerFile, JSON.stringify(config, null, 2), 'utf8');
console.log('wrangler.jsonc configured successfully with real Cloudflare D1, KV, Queues!');
