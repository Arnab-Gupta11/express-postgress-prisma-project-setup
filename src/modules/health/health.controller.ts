import type { Request, Response } from 'express';
import { asyncHandler } from '@/utils/asyncHandler';
import { sendSuccess, sendError } from '@/utils/response';
import { prisma } from '@/lib/prisma';
import { logger } from '@/lib/logger';
import { env } from '@/config/env';

const check = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
  sendSuccess(res, {
    status: 'ok',
    env: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

const dbCheck = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    sendSuccess(res, { status: 'ok', database: 'connected' });
  } catch (err) {
    logger.error({ err }, 'DB health check failed');
    sendError(res, 'Database connection failed', 503, (err as Error).message);
  }
});

export const healthController = { check, dbCheck };
