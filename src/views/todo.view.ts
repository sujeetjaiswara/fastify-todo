import { Todo } from '../models/todo.model.js';

interface SuccessResponse {
  success: true;
  message: string;
  data: Todo | Todo[];
}

interface ErrorResponse {
  success: false;
  message: string;
  data: null;
}

const TodoView = {
  formatOne(todo: Todo): Todo {
    return {
      id: todo.id,
      title: todo.title,
      description: todo.description,
      completed: todo.completed,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    };
  },

  formatMany(todos: Todo[]): Todo[] {
    return todos.map(this.formatOne);
  },

  success(data: Todo | Todo[], message: string = 'Success'): SuccessResponse {
    return { success: true, message, data };
  },

  error(message: string = 'An error occurred'): ErrorResponse {
    return { success: false, message, data: null };
  },
};

export default TodoView;
