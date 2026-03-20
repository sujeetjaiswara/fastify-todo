import fastify, { FastifyInstance, FastifyServerOptions } from 'fastify';
import sensible from '@fastify/sensible';
import todoRoutes from './routes/todo.routes';

function buildApp(opts: FastifyServerOptions = {}): FastifyInstance {
  const app = fastify(opts);

  app.register(sensible);
  app.register(todoRoutes, { prefix: '/api' });

  app.get('/health', async () => ({ status: 'ok' }));

  return app;
}

export default buildApp;
