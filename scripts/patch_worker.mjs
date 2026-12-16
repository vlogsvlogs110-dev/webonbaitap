import fs from 'fs';
import path from 'path';

const pokerRoot = 'C:/Users/Trung/Downloads/poker-face-main/poker-face-main';

// 1. Patch worker/index.ts
const p1 = path.join(pokerRoot, 'worker/index.ts');
let c1 = fs.readFileSync(p1, 'utf8');
c1 = c1.replace(/await env\.REPLAY_R2\.put/g, 'if (env.REPLAY_R2) await env.REPLAY_R2.put');
fs.writeFileSync(p1, c1, 'utf8');

// 2. Patch worker/routes/rooms.ts
const p2 = path.join(pokerRoot, 'worker/routes/rooms.ts');
let c2 = fs.readFileSync(p2, 'utf8');
c2 = c2.replace(/const obj = await env\.REPLAY_R2\.get/g, 'const obj = env.REPLAY_R2 ? await env.REPLAY_R2.get');
c2 = c2.replace(/const limited = await env\.JOIN_RATE_LIMIT\.limit\(/g, 'const limited = env.JOIN_RATE_LIMIT ? await env.JOIN_RATE_LIMIT.limit(');
fs.writeFileSync(p2, c2, 'utf8');

// 3. Patch worker/auth/passwordAuth.ts
const p3 = path.join(pokerRoot, 'worker/auth/passwordAuth.ts');
let c3 = fs.readFileSync(p3, 'utf8');
c3 = c3.replace(/const limited = await env\.AUTH_RATE_LIMIT\.limit\(/g, 'const limited = env.AUTH_RATE_LIMIT ? await env.AUTH_RATE_LIMIT.limit(');
fs.writeFileSync(p3, c3, 'utf8');

// 4. Patch worker/auth/oauth.ts
const p4 = path.join(pokerRoot, 'worker/auth/oauth.ts');
let c4 = fs.readFileSync(p4, 'utf8');
c4 = c4.replace(/const limited = await env\.AUTH_RATE_LIMIT\.limit\(/g, 'const limited = env.AUTH_RATE_LIMIT ? await env.AUTH_RATE_LIMIT.limit(');
fs.writeFileSync(p4, c4, 'utf8');

console.log('ALL WORKER FILES PATCHED SAFELY FOR FREE CLOUDFLARE DEPLOY');
