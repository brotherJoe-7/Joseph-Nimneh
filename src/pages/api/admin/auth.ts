import type { NextApiRequest, NextApiResponse } from 'next';
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getCookieFromHeader,
  verifyAdminSessionToken,
} from '@/lib/adminAuth';

function buildCookie(value: string, maxAge: number): string {
  const isProd = process.env.NODE_ENV === 'production';
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAge}`,
  ];
  if (isProd) parts.push('Secure');
  return parts.join('; ');
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const token = getCookieFromHeader(req.headers.cookie, ADMIN_COOKIE_NAME);
    const authenticated = await verifyAdminSessionToken(token);
    return res.status(200).json({
      authenticated,
      configured: Boolean(process.env.ADMIN_PASSWORD),
    });
  }

  if (req.method === 'POST') {
    const configuredPassword = process.env.ADMIN_PASSWORD;
    if (!configuredPassword) {
      return res.status(503).json({
        message: 'ADMIN_PASSWORD is not configured on the server. Add ADMIN_PASSWORD to your environment variables.',
      });
    }

    const { password } = req.body || {};
    if (typeof password !== 'string' || password.length === 0) {
      return res.status(400).json({ message: 'Password is required.' });
    }

    // Constant-time password check
    let diff = password.length ^ configuredPassword.length;
    const len = Math.max(password.length, configuredPassword.length);
    for (let i = 0; i < len; i++) {
      diff |= (password.charCodeAt(i) || 0) ^ (configuredPassword.charCodeAt(i) || 0);
    }

    if (diff !== 0) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = await createAdminSessionToken();
    res.setHeader('Set-Cookie', buildCookie(token, 60 * 60 * 12));
    return res.status(200).json({ authenticated: true });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', buildCookie('', 0));
    return res.status(200).json({ authenticated: false });
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
