import * as schema from './schema';
import { drizzle } from 'drizzle-orm/libsql';
import { useRuntimeConfig } from 'nuxt/server';

const config = useRuntimeConfig();
const dbFileName = config.db.fileName;

export const db = drizzle({ connection: dbFileName ?? '', casing: 'snake_case', schema });
