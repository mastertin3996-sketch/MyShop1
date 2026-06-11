import path from "node:path";
import { defineConfig } from "prisma/config";

// Prisma 7: schema більше не містить `url`. Завантажуємо .env вручну та
// передаємо рядок підключення через конфіг.
process.loadEnvFile?.();

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  datasource: {
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  },
});
