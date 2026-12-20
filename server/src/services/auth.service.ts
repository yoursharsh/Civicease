import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

const USER_PUBLIC_SELECT = {
  id: true,
  email: true,
  name: true,
  role: true,
  preferredLang: true,
  createdAt: true,
} as const;

const BCRYPT_ROUNDS = 12;
// Pre-computed dummy bcrypt hash (cost 12) used to equalize timing when email is not found
const DUMMY_PASSWORD_HASH =
  '$2b$12$C6UzMDM.H6dfI/f/IKcEeO9aL6f9xE/7Y9L2.eS4Q6yT8gG2K8d8u';

export async function registerUser(input: {
  email: string;
  password: string;
  name: string;
  preferredLang?: 'en' | 'te';
}) {
  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    throw new AppError(409, 'An account with this email already exists');
  }

  const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
  return prisma.user.create({
    data: {
      email: normalizedEmail,
      passwordHash,
      name: input.name.trim(),
      preferredLang: input.preferredLang ?? 'en',
      role: 'CITIZEN',
    },
    select: USER_PUBLIC_SELECT,
  });
}

export async function authenticateUser(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (!user) {
    await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
    throw new AppError(401, 'Invalid credentials');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new AppError(401, 'Invalid credentials');
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    preferredLang: user.preferredLang,
    createdAt: user.createdAt,
  };
}

export async function getUserProfile(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: USER_PUBLIC_SELECT,
  });
}
