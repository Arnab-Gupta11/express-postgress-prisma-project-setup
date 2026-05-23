import type { Request, Response, NextFunction } from 'express';
import type { ZodObject, ZodRawShape } from 'zod';
import { sendBadRequest } from '@/utils/response';

interface ValidateSchema {
  body?: ZodObject<ZodRawShape>;
  query?: ZodObject<ZodRawShape>;
  params?: ZodObject<ZodRawShape>;
}

export const validate =
  (schema: ValidateSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    try {
      if (schema.body) req.body = schema.body.parse(req.body);
      if (schema.query) req.query = schema.query.parse(req.query) as typeof req.query;
      if (schema.params) req.params = schema.params.parse(req.params);
      next();
    } catch (err: unknown) {
      // Zod 4 — .issues (was .errors in v3)
      const zodErr = err as { issues?: Array<{ path: string[]; message: string }> };
      if (zodErr.issues) {
        const message = zodErr.issues
          .map((e) => `${e.path.join('.')}: ${e.message}`)
          .join(', ');
        sendBadRequest(res, 'Validation failed', message);
        return;
      }
      next(err);
    }
  };
