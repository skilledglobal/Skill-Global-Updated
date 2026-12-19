import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

export const COOKIE_NAME = 'sg_token';
const DAY_MS = 24 * 60 * 60 * 1000;

export function signToken(userId, rememberMe = false) {
  return jwt.sign({ sub: String(userId) }, config.jwtSecret, {
    expiresIn: rememberMe ? '30d' : '1d'
  });
}

function cookieBase() {
  return {
    httpOnly: true,
    secure: config.isProd || config.cookieSameSite === 'none',
    sameSite: config.cookieSameSite,
    path: '/'
  };
}

export function setAuthCookie(res, token, rememberMe = false) {
  const options = cookieBase();
  // With "remember me" the cookie survives browser restarts; otherwise it is a session cookie.
  if (rememberMe) options.maxAge = 30 * DAY_MS;
  res.cookie(COOKIE_NAME, token, options);
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieBase());
}
