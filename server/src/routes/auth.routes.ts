import { Router } from 'express';
import { z } from 'zod';
import { login, logout, me, register } from '../controllers/auth.controller.js';
import { optionalAuth } from '../middleware/auth.js';
import { authRateLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';

const registerSchema = z
  .object({
    email: z.string().email().max(160),
    password: z.string().min(8, 'Password must be at least 8 characters').max(128),
    name: z.string().min(2).max(80),
    preferredLang: z.enum(['en', 'te']).optional(),
  })
  .strict();

const loginSchema = z
  .object({
    email: z.string().email().max(160),
    password: z.string().min(1).max(128),
  })
  .strict();

export const authRouter = Router();

authRouter.post('/register', authRateLimiter, validate({ body: registerSchema }), register);
authRouter.post('/login', authRateLimiter, validate({ body: loginSchema }), login);
authRouter.post('/logout', logout);
authRouter.get('/me', optionalAuth, me);
