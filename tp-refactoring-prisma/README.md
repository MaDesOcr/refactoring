# TP Refactoring (Express + Prisma)

## Installation
```bash
npm install
cp .env.example .env
```

## Prisma
```bash
npx prisma generate
npx prisma migrate dev --name init
```

## Lancer l'API
```bash
npm run dev
# ou
npm start
```

## Endpoints
- GET `/health`
- POST `/users`
- GET `/users?search=...`
- GET `/users/:id` (inclut `stats` et `tasks`)
- DELETE `/users/:id` (bloqué si le user a des tâches `DONE`)
- POST `/tasks`
- GET `/tasks?status=TODO&priority=2&userId=1&overdue=true`
- PATCH `/tasks/:id`
- DELETE `/tasks/:id`
