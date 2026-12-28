import { db } from '../db/db';
import { definePlugin } from 'nitro';
import { migrate } from 'drizzle-orm/libsql/migrator';
import { useRuntimeConfig } from 'nuxt/server';

export default definePlugin(async () => {
  const config = useRuntimeConfig();
  const migrationsFolder = config.db.migrationsFolder;
  await migrate(db, { migrationsFolder });
});
