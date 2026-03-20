import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { todos, TodoRow } from '../db/schema.js';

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

const toTodo = (row: TodoRow): Todo => ({
  id: row.id,
  title: row.title,
  description: row.description,
  completed: row.completed,
  createdAt: row.createdAt.toISOString(),
  updatedAt: row.updatedAt.toISOString(),
});

const TodoModel = {
  findAll: async (): Promise<Todo[]> => {
    const rows = await db.select().from(todos);
    return rows.map(toTodo);
  },

  findById: async (id: string): Promise<Todo | null> => {
    const rows = await db.select().from(todos).where(eq(todos.id, id));
    if (rows.length === 0) return null;
    return toTodo(rows[0]);
  },

  create: async ({ title, description = '' }: CreateTodoInput): Promise<Todo> => {
    const rows = await db.insert(todos).values({ title, description }).returning();
    return toTodo(rows[0]);
  },

  update: async (id: string, data: UpdateTodoInput): Promise<Todo | null> => {
    const rows = await db
      .update(todos)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(todos.id, id))
      .returning();
    if (rows.length === 0) return null;
    return toTodo(rows[0]);
  },

  delete: async (id: string): Promise<Todo | null> => {
    const rows = await db.delete(todos).where(eq(todos.id, id)).returning();
    if (rows.length === 0) return null;
    return toTodo(rows[0]);
  },
};

export default TodoModel;
