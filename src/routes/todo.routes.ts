import { FastifyInstance } from 'fastify';
import TodoController from '../controllers/todo.controller.js';
import { paramsSchema, createSchema, updateSchema } from './todo.schema.js';

async function todoRoutes(fastify: FastifyInstance) {
  fastify.get('/todos', TodoController.getAll);
  fastify.get('/todos/:id', { schema: paramsSchema }, TodoController.getById);

  fastify.post('/todos', { schema: createSchema }, TodoController.create);
  fastify.put('/todos/:id', { schema: { ...paramsSchema, ...updateSchema } }, TodoController.update);

  fastify.delete('/todos/:id', { schema: paramsSchema }, TodoController.delete);
}

export default todoRoutes;
