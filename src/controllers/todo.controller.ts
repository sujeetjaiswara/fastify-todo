import { FastifyRequest, FastifyReply } from 'fastify';
import TodoModel, { CreateTodoInput, UpdateTodoInput } from '../models/todo.model';
import TodoView from '../views/todo.view';

const TodoController = {
  getAll(req: FastifyRequest, reply: FastifyReply) {
    const todos = TodoModel.findAll();
    return reply.send(TodoView.success(TodoView.formatMany(todos), 'Todos retrieved'));
  },

  getById(req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    const todo = TodoModel.findById(req.params.id);
    if (!todo) {
      return reply.code(404).send(TodoView.error('Todo not found'));
    }
    return reply.send(TodoView.success(TodoView.formatOne(todo), 'Todo retrieved'));
  },

  create(req: FastifyRequest<{ Body: CreateTodoInput }>, reply: FastifyReply) {
    const { title, description } = req.body;
    const todo = TodoModel.create({ title, description });
    return reply.code(201).send(TodoView.success(TodoView.formatOne(todo), 'Todo created'));
  },

  update(req: FastifyRequest<{ Params: { id: string }; Body: UpdateTodoInput }>, reply: FastifyReply) {
    const todo = TodoModel.update(req.params.id, req.body);
    if (!todo) {
      return reply.code(404).send(TodoView.error('Todo not found'));
    }
    return reply.send(TodoView.success(TodoView.formatOne(todo), 'Todo updated'));
  },

  delete(req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    const todo = TodoModel.delete(req.params.id);
    if (!todo) {
      return reply.code(404).send(TodoView.error('Todo not found'));
    }
    return reply.send(TodoView.success(TodoView.formatOne(todo), 'Todo deleted'));
  },
};

export default TodoController;
