import { db } from '../db/db';
import { migrate } from 'drizzle-orm/libsql/migrator';

export default defineNitroPlugin(async () => {
  const config = useRuntimeConfig();
  const migrationsFolder = config.db.migrationsFolder;
  await migrate(db, { migrationsFolder });
});
