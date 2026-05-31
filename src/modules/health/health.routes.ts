import { Router } from 'express';
import { healthController } from './health.controller';

const router = Router();

/**
 * @openapi
 * /api/v1/health:
 *   get:
 *     tags: [Health]
 *     summary: Server health check
 *     description: Returns server status, environment, uptime, node version
 *     responses:
 *       200:
 *         description: Server is healthy
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         status: { type: string, example: ok }
 *                         env: { type: string, example: development }
 *                         uptime: { type: number, example: 123.45 }
 *                         nodeVersion: { type: string, example: v20.0.0 }
 */
router.get('/', healthController.check);

/**
 * @openapi
 * /api/v1/health/db:
 *   get:
 *     tags: [Health]
 *     summary: Database health check
 *     description: Checks if the NeonDB database connection is active
 *     responses:
 *       200:
 *         description: Database is connected
 *       503:
 *         description: Database connection failed
 */
router.get('/db', healthController.dbCheck);

/**
 * @openapi
 * /api/v1/health/runtime:
 *   get:
 *     tags: [Health]
 *     summary: Runtime statistics
 *     description: Returns memory usage, response time averages, process info
 *     responses:
 *       200:
 *         description: Runtime stats
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         memUsed: { type: string, example: 45MB }
 *                         memTotal: { type: string, example: 128MB }
 *                         avgResponseTime: { type: string, example: 12ms }
 *                         nodeVersion: { type: string, example: v20.0.0 }
 */
router.get('/runtime', healthController.runtimeStats);

export { router as healthRouter };
