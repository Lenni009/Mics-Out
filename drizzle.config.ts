import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: process.env.NUXT_DB_MIGRATIONS_FOLDER ?? '',
  schema: './server/db/schema.ts',
  dialect: 'sqlite',
  casing: 'snake_case',
  dbCredentials: {
    url: process.env.NUXT_DB_FILE_NAME ?? '',
  },
});
