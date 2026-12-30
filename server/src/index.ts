import { app } from './app.js';
import { env, isProd } from './config/env.js';
import { prisma } from './lib/prisma.js';

const server = app.listen(env.PORT, () => {
  if (isProd) {
    console.log(`CivicEase API listening on port ${env.PORT} (/api/v1)`);
  } else {
    console.log(`CivicEase API listening on http://localhost:${env.PORT}/api/v1`);
  }
});

async function shutdown(signal: string) {
  console.log(`Received ${signal}, shutting down cleanly...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
