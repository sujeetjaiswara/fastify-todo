import { v4 as uuidv4 } from 'uuid';

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoInput {
  title: string;
  description?: string;
}

export interface UpdateTodoInput {
  title?: string;
  description?: string;
  completed?: boolean;
}

const todos = new Map<string, Todo>();

const TodoModel = {
  findAll(): Todo[] {
    return Array.from(todos.values());
  },

  findById(id: string): Todo | null {
    return todos.get(id) || null;
  },

  create({ title, description = '' }: CreateTodoInput): Todo {
    const todo: Todo = {
      id: uuidv4(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    todos.set(todo.id, todo);
    return todo;
  },

  update(id: string, data: UpdateTodoInput): Todo | null {
    const todo = todos.get(id);
    if (!todo) return null;

    const updated: Todo = {
      ...todo,
      ...data,
      id,
      updatedAt: new Date().toISOString(),
    };
    todos.set(id, updated);
    return updated;
  },

  delete(id: string): Todo | null {
    const todo = todos.get(id);
    if (!todo) return null;
    todos.delete(id);
    return todo;
  },
};

export default TodoModel;
