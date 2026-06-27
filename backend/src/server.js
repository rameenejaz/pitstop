import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import bcrypt from 'bcrypt';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import 'dotenv/config';
import { db } from './db.js';
import { issueToken, requireAuth, allowRoles } from './auth.js';
import { validateLogin, validateRegistration } from './validation.js';

const app = express();
const port = Number(process.env.PORT || 3000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const builtFrontendDir = path.resolve(__dirname, '../../web/dist');
const frontendDir = fs.existsSync(builtFrontendDir) ? builtFrontendDir : path.resolve(__dirname, '../../frontend');

app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || false, methods: ['GET', 'POST'] }));
app.use(express.json({ limit: '16kb' }));
app.use(express.static(frontendDir));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false, message: { error: 'Too many attempts. Please try again in 15 minutes.' } });

function publicUser(user) {
  return { id: user.id, email: user.email, firstName: user.first_name, lastName: user.last_name, role: user.role };
}

app.post('/api/auth/register', authLimiter, async (req, res, next) => {
  const { errors, value } = validateRegistration(req.body);
  if (Object.keys(errors).length) return res.status(422).json({ error: 'Please correct the highlighted fields.', fields: errors });
  try {
    const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [value.email]);
    if (existing.length) return res.status(409).json({ error: 'An account already exists for that email.' });
    const passwordHash = await bcrypt.hash(value.password, 12);
    const [result] = await db.execute(
      "INSERT INTO users (email, password_hash, first_name, last_name, role, status, email_verified_at) VALUES (?, ?, ?, ?, 'customer', 'active', NOW())",
      [value.email, passwordHash, value.firstName, value.lastName]
    );
    const user = { id: result.insertId, email: value.email, first_name: value.firstName, last_name: value.lastName, role: 'customer', token_version: 0 };
    return res.status(201).json({ message: 'Account created.', token: issueToken(user), user: publicUser(user) });
  } catch (error) { next(error); }
});

app.post('/api/auth/login', authLimiter, async (req, res, next) => {
  const { errors, value } = validateLogin(req.body);
  if (Object.keys(errors).length) return res.status(422).json({ error: 'Please correct the highlighted fields.', fields: errors });
  try {
    const [rows] = await db.execute('SELECT id, email, password_hash, first_name, last_name, role, status, token_version FROM users WHERE email = ? AND deleted_at IS NULL', [value.email]);
    const user = rows[0];
    const valid = user && await bcrypt.compare(value.password, user.password_hash);
    if (!valid || user.status !== 'active') return res.status(401).json({ error: 'Invalid email or password.' });
    await db.execute('UPDATE users SET last_login_at = NOW() WHERE id = ?', [user.id]);
    return res.json({ message: 'Welcome back.', token: issueToken(user), user: publicUser(user) });
  } catch (error) { next(error); }
});

app.post('/api/auth/logout', requireAuth, async (req, res, next) => {
  try {
    await db.execute('UPDATE users SET token_version = token_version + 1 WHERE id = ?', [req.user.id]);
    res.status(204).end();
  } catch (error) { next(error); }
});

app.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));
app.get('/api/account/dashboard', requireAuth, (req, res) => res.json({ message: `Welcome, ${req.user.first_name}.`, user: publicUser(req.user) }));
app.get('/api/admin/users', requireAuth, allowRoles('admin'), async (req, res, next) => {
  try {
    const [users] = await db.execute('SELECT id, email, first_name, last_name, role, status, created_at FROM users WHERE deleted_at IS NULL ORDER BY created_at DESC LIMIT 100');
    res.json({ users });
  } catch (error) { next(error); }
});

app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'That record already exists.' });
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

app.listen(port, () => console.log(`Server listening at http://localhost:${port}`));
