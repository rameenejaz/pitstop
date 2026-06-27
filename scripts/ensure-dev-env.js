import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomBytes } from 'node:crypto';

const envPath = resolve(process.cwd(), '.env');

if (!existsSync(envPath)) {
  const secret = randomBytes(48).toString('base64url');
  const env = `# Generated automatically for local development. Do not commit this file.\nPORT=3000\nNODE_ENV=development\nMYSQL_HOST=127.0.0.1\nMYSQL_PORT=3306\nMYSQL_DATABASE=commerce_app\nMYSQL_USER=root\nMYSQL_PASSWORD=\nJWT_SECRET=${secret}\nJWT_EXPIRES_IN=1h\nCORS_ORIGIN=http://localhost:5173\n`;
  writeFileSync(envPath, env, { encoding: 'utf8', mode: 0o600 });
  console.log('Created .env for local development. Update the MySQL settings there if needed.');
}
