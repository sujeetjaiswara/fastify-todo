import fastify, { FastifyInstance, FastifyServerOptions } from 'fastify';
import sensible from '@fastify/sensible';
import todoRoutes from './routes/todo.routes.js';
import { client, testConnection } from './db/connection.js';

const buildApp = async (opts: FastifyServerOptions = {}): Promise<FastifyInstance> => {
  const app = fastify(opts);

  await app.register(sensible);
  await app.register(todoRoutes, { prefix: '/api' });

  app.get('/health', async () => {
    try {
      await testConnection();
      return { status: 'ok', db: 'connected' };
    } catch {
      return { status: 'degraded', db: 'disconnected' };
    }
  });

  app.addHook('onClose', async () => {
    await client.end();
  });

  return app;
};

export default buildApp;
