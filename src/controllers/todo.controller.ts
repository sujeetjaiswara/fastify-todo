import { FastifyRequest, FastifyReply } from 'fastify';
import TodoModel, { CreateTodoInput, UpdateTodoInput } from '../models/todo.model.js';
import TodoView from '../views/todo.view.js';

const TodoController = {
  getAll: async (req: FastifyRequest, reply: FastifyReply) => {
    const todos = await TodoModel.findAll();
    return reply.send(TodoView.success(TodoView.formatMany(todos), 'Todos retrieved'));
  },

  getById: async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const todo = await TodoModel.findById(req.params.id);
    if (!todo) {
      return reply.code(404).send(TodoView.error('Todo not found'));
    }
    return reply.send(TodoView.success(TodoView.formatOne(todo), 'Todo retrieved'));
  },

  create: async (req: FastifyRequest<{ Body: CreateTodoInput }>, reply: FastifyReply) => {
    const { title, description } = req.body;
    const todo = await TodoModel.create({ title, description });
    return reply.code(201).send(TodoView.success(TodoView.formatOne(todo), 'Todo created'));
  },

  update: async (req: FastifyRequest<{ Params: { id: string }; Body: UpdateTodoInput }>, reply: FastifyReply) => {
    const todo = await TodoModel.update(req.params.id, req.body);
    if (!todo) {
      return reply.code(404).send(TodoView.error('Todo not found'));
    }
    return reply.send(TodoView.success(TodoView.formatOne(todo), 'Todo updated'));
  },

  delete: async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const todo = await TodoModel.delete(req.params.id);
    if (!todo) {
      return reply.code(404).send(TodoView.error('Todo not found'));
    }
    return reply.send(TodoView.success(TodoView.formatOne(todo), 'Todo deleted'));
  },
};

export default TodoController;
