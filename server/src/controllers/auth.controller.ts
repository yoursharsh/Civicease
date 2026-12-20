import type { Request, Response } from 'express';
import * as authService from '../services/auth.service.js';
import { clearAuthCookie, setAuthCookie, signAuthToken } from '../middleware/auth.js';

export async function register(req: Request, res: Response): Promise<void> {
  const user = await authService.registerUser(req.body);
  const token = signAuthToken({ userId: user.id, email: user.email, role: user.role });
  setAuthCookie(res, token);
  res.status(201).json({ user });
}

export async function login(req: Request, res: Response): Promise<void> {
  const user = await authService.authenticateUser(req.body.email, req.body.password);
  const token = signAuthToken({ userId: user.id, email: user.email, role: user.role });
  setAuthCookie(res, token);
  res.json({ user });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  clearAuthCookie(res);
  res.json({ message: 'Logged out' });
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.json({ user: null });
    return;
  }
  const user = await authService.getUserProfile(req.user.userId);
  res.json({ user: user ?? null });
}
