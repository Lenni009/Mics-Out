import { cachedConfig } from '../utils/cache';
import { config } from '../db/schema';
import { db } from '../db/db';
import { definePlugin } from 'nitro';
import { migrate } from 'drizzle-orm/libsql/migrator';
import { useRuntimeConfig } from 'nuxt/server';

export default definePlugin(async () => {
  const {
    apiKey,
    basicAuthPassword,
    defaultRefreshInterval,
    db: { migrationsFolder },
  } = useRuntimeConfig();
  await migrate(db, { migrationsFolder });

  const configFromDb = await cachedConfig();

  if (!configFromDb) {
    await db
      .insert(config)
      .values({ apiKey, adminPassword: basicAuthPassword, pollingInterval: defaultRefreshInterval })
      .onConflictDoNothing();
  }
});
