# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A RESTful TODO API built with Fastify, TypeScript, Drizzle ORM, and PostgreSQL. Uses an MVC architecture with clean separation between models, views, controllers, and routes.

## Tech Stack

- **Runtime:** Node.js with TypeScript (ESM via `"type": "module"`)
- **Framework:** Fastify 5
- **ORM:** Drizzle ORM with postgres.js driver
- **Database:** PostgreSQL
- **Module resolution:** Node16 (requires `.js` extensions in imports)

## Common Commands

- `npm run dev` — start dev server with hot reload (tsx --watch)
- `npm run build` — compile TypeScript (`tsc`)
- `npm start` — build and run production server
- `npm run db:generate` — generate Drizzle migrations from schema changes
- `npm run db:migrate` — apply pending migrations
- `npm run db:studio` — open Drizzle Studio

## Architecture

```
src/
├── db/               # Database layer (connection + Drizzle schema)
├── models/           # Data access (async Drizzle queries)
├── views/            # Response formatting
├── controllers/      # Request handlers
├── routes/           # Route definitions + JSON schema validation
├── app.ts            # Fastify app setup (plugins, hooks)
└── server.ts         # Entry point
```

- **Models** are the data-access boundary — all DB queries live here
- **Controllers** handle request/response, delegate to models
- **Views** format consistent API responses (`{ success, message, data }`)
- **Routes** define endpoints and attach JSON schema validation

## Conventions

- Use arrow functions over function declarations
- Use early return pattern over nested conditions
- All model methods are async (return Promises)
- Imports use `.js` extensions (required by Node16 ESM resolution)
- Database schema is defined in `src/db/schema.ts` using Drizzle's `pgTable`
- Environment config: `DATABASE_URL` env var required (use `.env` file locally)
- Drizzle config lives at `drizzle.config.ts` in the project root
