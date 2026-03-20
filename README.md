# ✅ Fastify TODO API

A RESTful TODO API built with Fastify, TypeScript, Drizzle ORM, and PostgreSQL.

## 🛠️ Tech Stack

- ⚡ **Runtime:** Node.js with TypeScript
- 🚀 **Framework:** Fastify
- 🗃️ **ORM:** Drizzle ORM
- 🐘 **Database:** PostgreSQL

## 📋 Prerequisites

- 📦 Node.js >= 18
- 🐘 PostgreSQL

## ⚙️ Setup

1. 📥 Install dependencies:

```bash
npm install
```

2. 🔐 Create a `.env` file in the project root:

```
DATABASE_URL=postgresql://user:password@localhost:5432/fastify_todo
```

3. 🗄️ Generate and run database migrations:

```bash
npm run db:generate
npm run db:migrate
```

4. 🚀 Start the development server:

```bash
npm run dev
```

The server starts on `http://localhost:3000` by default. Set the `PORT` environment variable to change it.

## 📜 Scripts

| Script | Description |
|---|---|
| `npm run dev` | 🔄 Start dev server with hot reload |
| `npm run build` | 🏗️ Compile TypeScript |
| `npm start` | 🚀 Build and start production server |
| `npm run db:generate` | 📝 Generate database migrations |
| `npm run db:migrate` | ⬆️ Apply pending migrations |
| `npm run db:studio` | 🔍 Open Drizzle Studio (visual DB browser) |

## 🌐 API Endpoints

### 💚 Health Check

```
GET /health
```

Returns `{ "status": "ok" }`.

### 📝 Todos

| Method | Endpoint | Description |
|---|---|---|
| 🟢 `GET` | `/api/todos` | List all todos |
| 🔵 `GET` | `/api/todos/:id` | Get a todo by ID |
| 🟡 `POST` | `/api/todos` | Create a new todo |
| 🟠 `PUT` | `/api/todos/:id` | Update a todo |
| 🔴 `DELETE` | `/api/todos/:id` | Delete a todo |

#### ➕ Create a Todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

#### ✏️ Update a Todo

```bash
curl -X PUT http://localhost:3000/api/todos/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

#### 📦 Response Format

All endpoints return a consistent response shape:

```json
{
  "success": true,
  "message": "Todos retrieved",
  "data": [
    {
      "id": "uuid",
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "createdAt": "2026-03-20T12:00:00.000Z",
      "updatedAt": "2026-03-20T12:00:00.000Z"
    }
  ]
}
```

## 🏗️ Project Structure

```
src/
├── 🗃️ db/
│   ├── connection.ts    # Database connection
│   └── schema.ts        # Drizzle table definitions
├── 📊 models/
│   └── todo.model.ts    # Data access layer
├── 👁️ views/
│   └── todo.view.ts     # Response formatting
├── 🎮 controllers/
│   └── todo.controller.ts  # Request handlers
├── 🛤️ routes/
│   ├── todo.routes.ts   # Route definitions
│   └── todo.schema.ts   # JSON schema validation
├── ⚡ app.ts             # Fastify app setup
└── 🚀 server.ts         # Entry point
```

## 📄 License

MIT
