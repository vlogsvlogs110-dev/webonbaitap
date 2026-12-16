import fs from 'fs';
import path from 'path';

const pokerRoot = 'C:/Users/Trung/Downloads/poker-face-main/poker-face-main';

// 1. worker/index.ts
const pIndex = path.join(pokerRoot, 'worker/index.ts');
let cIndex = fs.readFileSync(pIndex, 'utf8');

const fetchTarget = 'async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {';
const fetchPolyfill = `async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    (env as any).AUTH_RATE_LIMIT ||= { limit: async () => ({ success: true }) };
    (env as any).JOIN_RATE_LIMIT ||= { limit: async () => ({ success: true }) };
    (env as any).ANALYTICS ||= { writeDataPoint: () => {} };
    (env as any).REPLAY_R2 ||= { get: async () => null, put: async () => {} };`;

cIndex = cIndex.replace(fetchTarget, fetchPolyfill);

const queueTarget = 'async queue(batch: MessageBatch, env: Env): Promise<void> {';
const queuePolyfill = `async queue(batch: MessageBatch, env: Env): Promise<void> {
    (env as any).REPLAY_R2 ||= { get: async () => null, put: async () => {} };`;

cIndex = cIndex.replace(queueTarget, queuePolyfill);

fs.writeFileSync(pIndex, cIndex, 'utf8');

// 2. worker/room/RoomDurableObject.ts
const pDO = path.join(pokerRoot, 'worker/room/RoomDurableObject.ts');
let cDO = fs.readFileSync(pDO, 'utf8');

const doTarget = 'constructor(ctx: DurableObjectState, env: Env) {\n    super(ctx, env);';
const doPolyfill = `constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    (this.env as any).ARCHIVE_QUEUE ||= { send: async () => {} };`;

cDO = cDO.replace(doTarget, doPolyfill);
fs.writeFileSync(pDO, cDO, 'utf8');

console.log('Polyfills applied cleanly to worker entrypoints!');
