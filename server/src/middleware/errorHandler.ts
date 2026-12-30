import type { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: unknown,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

function isMalformedJsonError(err: unknown): boolean {
  if (!(err instanceof SyntaxError)) return false;
  const parserErr = err as SyntaxError & {
    type?: unknown;
    status?: unknown;
    statusCode?: unknown;
  };
  return (
    parserErr.type === 'entity.parse.failed' ||
    ((parserErr.status === 400 || parserErr.statusCode === 400) && 'body' in parserErr)
  );
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.message,
      ...(err.details ? { details: err.details } : {}),
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation failed',
      details: err.flatten().fieldErrors,
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({ error: 'A record with this unique value already exists' });
      return;
    }
    if (err.code === 'P2025') {
      res.status(404).json({ error: 'Requested record was not found' });
      return;
    }
  }

  if (
    typeof err === 'object' &&
    err !== null &&
    'type' in err &&
    (err as { type?: unknown }).type === 'entity.too.large'
  ) {
    res.status(413).json({ error: 'Request payload too large' });
    return;
  }

  if (isMalformedJsonError(err)) {
    res.status(400).json({ error: 'Invalid JSON body' });
    return;
  }

  if (process.env.NODE_ENV === 'production') {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Unhandled server error:', message);
  } else {
    console.error('Unhandled server error:', err);
  }
  res.status(500).json({ error: 'Internal server error' });
}
