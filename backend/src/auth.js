import jwt from 'jsonwebtoken';
import { db } from './db.js';

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32) throw new Error('JWT_SECRET must be set to at least 32 characters.');

export function issueToken(user) {
  return jwt.sign(
    { sub: String(user.id), email: user.email, role: user.role, tv: user.token_version },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h', issuer: 'commerce-auth', audience: 'commerce-web' }
  );
}

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ error: 'Authentication required.' });
  try {
    const token = jwt.verify(header.slice(7), secret, { issuer: 'commerce-auth', audience: 'commerce-web' });
    const [rows] = await db.execute(
      'SELECT id, email, first_name, last_name, role, status, token_version FROM users WHERE id = ? AND deleted_at IS NULL',
      [token.sub]
    );
    const user = rows[0];
    if (!user || user.status !== 'active' || user.token_version !== token.tv) {
      return res.status(401).json({ error: 'Session is no longer valid.' });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired access token.' });
  }
}

export function allowRoles(...roles) {
  return (req, res, next) => roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ error: 'You do not have permission to access this resource.' });
}
