import fs from 'fs';
import path from 'path';

const pokerRoot = 'C:/Users/Trung/Downloads/poker-face-main/poker-face-main';

// Git checkout / reset them or replace properly
// 1. worker/routes/rooms.ts:1226
const p2 = path.join(pokerRoot, 'worker/routes/rooms.ts');
let c2 = fs.readFileSync(p2, 'utf8');
c2 = c2.replace(/const obj = env\.REPLAY_R2 \? await env\.REPLAY_R2\.get/g, 'const obj = await env.REPLAY_R2?.get');
c2 = c2.replace(/const limited = env\.JOIN_RATE_LIMIT \? await env\.JOIN_RATE_LIMIT\.limit\(/g, 'const limited = env.JOIN_RATE_LIMIT ? await env.JOIN_RATE_LIMIT.limit(');
// fix any missing : { success: true }
c2 = c2.replace(/const limited = env\.JOIN_RATE_LIMIT \? await env\.JOIN_RATE_LIMIT\.limit\((.*?)\);/g, 'const limited = env.JOIN_RATE_LIMIT ? await env.JOIN_RATE_LIMIT.limit($1) : { success: true };');
fs.writeFileSync(p2, c2, 'utf8');

// 2. worker/auth/passwordAuth.ts
const p3 = path.join(pokerRoot, 'worker/auth/passwordAuth.ts');
let c3 = fs.readFileSync(p3, 'utf8');
c3 = c3.replace(/const limited = env\.AUTH_RATE_LIMIT \? await env\.AUTH_RATE_LIMIT\.limit\(([\s\S]*?)\);/g, 'const limited = env.AUTH_RATE_LIMIT ? await env.AUTH_RATE_LIMIT.limit($1) : { success: true };');
fs.writeFileSync(p3, c3, 'utf8');

// 3. worker/auth/oauth.ts
const p4 = path.join(pokerRoot, 'worker/auth/oauth.ts');
let c4 = fs.readFileSync(p4, 'utf8');
c4 = c4.replace(/const limited = env\.AUTH_RATE_LIMIT \? await env\.AUTH_RATE_LIMIT\.limit\(([\s\S]*?)\);/g, 'const limited = env.AUTH_RATE_LIMIT ? await env.AUTH_RATE_LIMIT.limit($1) : { success: true };');
fs.writeFileSync(p4, c4, 'utf8');

console.log('Fixed TypeScript syntax errors in worker files');
