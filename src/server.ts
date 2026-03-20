import buildApp from './app.js';
import { testConnection } from './db/connection.js';

const start = async () => {
  const app = await buildApp({ logger: true });

  try {
    await testConnection();
    app.log.info('Database connection verified');
  } catch (err) {
    app.log.error(err, 'Failed to connect to database');
    process.exit(1);
  }

  try {
    await app.listen({ port: Number(process.env.PORT) || 3000, host: '0.0.0.0' });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }

  const shutdown = async () => {
    app.log.info('Shutting down gracefully...');
    await app.close();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};

start();
