export const paramsSchema = {
  params: {
    type: 'object' as const,
    required: ['id'],
    properties: {
      id: { type: 'string' as const, format: 'uuid' },
    },
  },
};

export const createSchema = {
  body: {
    type: 'object' as const,
    required: ['title'],
    properties: {
      title: { type: 'string' as const, minLength: 1 },
      description: { type: 'string' as const },
    },
  },
};

export const updateSchema = {
  body: {
    type: 'object' as const,
    properties: {
      title: { type: 'string' as const, minLength: 1 },
      description: { type: 'string' as const },
      completed: { type: 'boolean' as const },
    },
  },
};
