import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import type { UserRole } from '@prisma/client';
import { env, isProd } from '../config/env.js';
import { AppError } from './errorHandler.js';

const AUTH_COOKIE_NAME = 'civicease_token';

export interface AuthPayload {
  userId: string;
  email: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
const COOKIE_SAME_SITE = env.COOKIE_SAME_SITE ?? 'lax';

export function signAuthToken(payload: AuthPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '24h' });
}

export function setAuthCookie(res: Response, token: string): void {
  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProd || COOKIE_SAME_SITE === 'none',
    sameSite: COOKIE_SAME_SITE,
    maxAge: TOKEN_TTL_MS,
    path: '/',
  });
}

export function clearAuthCookie(res: Response): void {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    secure: isProd || COOKIE_SAME_SITE === 'none',
    sameSite: COOKIE_SAME_SITE,
    path: '/',
  });
}

function readToken(req: Request): AuthPayload | null {
  const cookieToken = req.cookies?.[AUTH_COOKIE_NAME] as string | undefined;
  const header = req.headers.authorization;
  const bearerToken = header?.startsWith('Bearer ') ? header.slice(7) : undefined;
  const token = cookieToken || bearerToken;

  if (!token) return null;
  try {
    return jwt.verify(token, env.JWT_SECRET) as AuthPayload;
  } catch {
    return null;
  }
}

export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const payload = readToken(req);
  if (payload) {
    req.user = payload;
  }
  next();
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const payload = readToken(req);
  if (!payload) {
    next(new AppError(401, 'Authentication required'));
    return;
  }
  req.user = payload;
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  requireAuth(req, res, (err?: unknown) => {
    if (err) {
      next(err);
      return;
    }
    if (req.user?.role !== 'ADMIN') {
      next(new AppError(403, 'Admin privileges required'));
      return;
    }
    next();
  });
}
