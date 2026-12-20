import { Router } from 'express';
import { healthRouter } from './health.routes.js';
import { servicesRouter } from './services.routes.js';
import { reportsRouter } from './reports.routes.js';
import { authRouter } from './auth.routes.js';
import { progressRouter } from './progress.routes.js';
import { adminRouter } from './admin.routes.js';

export const v1Router = Router();

v1Router.use('/health', healthRouter);
v1Router.use('/services', servicesRouter);
v1Router.use('/reports', reportsRouter);
v1Router.use('/auth', authRouter);
v1Router.use('/progress', progressRouter);
v1Router.use('/admin', adminRouter);
