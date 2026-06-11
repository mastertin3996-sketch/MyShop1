# MyShop1

Демо інтернет-магазин на **Next.js 16 + Prisma 7** (SQLite для прототипу).

## Стек

- **Next.js 16** (App Router, Turbopack, React 19)
- **Prisma 7** з driver-adapter `@prisma/adapter-better-sqlite3`
- **Tailwind CSS 4**
- **TypeScript**

## Швидкий старт

```bash
npm install
cp .env.example .env      # DATABASE_URL="file:./dev.db"
npm run db:push           # створити схему БД
npm run seed              # наповнити демо-товарами
npm run dev               # http://localhost:3000
```

## Скрипти

| Команда           | Опис                              |
| ----------------- | --------------------------------- |
| `npm run dev`     | Запуск дев-сервера                |
| `npm run build`   | Продакшн-збірка                   |
| `npm run db:push` | Синхронізація схеми Prisma з БД    |
| `npm run seed`    | Наповнення демо-даними            |

## Модель даних

- **Product** — товар (назва, опис, ціна в копійках, залишок)
- **Order** — замовлення (клієнт, статус, сума)
- **OrderItem** — позиція замовлення

## Перехід на PostgreSQL

1. У `prisma/schema.prisma` змінити `datasource db { provider = "postgresql" }`.
2. Замінити адаптер у `lib/prisma.ts` на `@prisma/adapter-pg`.
3. Оновити `DATABASE_URL` на рядок підключення до Postgres.

> Prisma 7: схема не містить `url` — рядок підключення задається в `prisma.config.ts`,
> а `PrismaClient` потребує driver-adapter.
