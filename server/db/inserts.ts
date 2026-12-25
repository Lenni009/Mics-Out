import { db } from './db';
import { users } from './schema';

export async function addUser(userId: string) {
  await db.insert(users).values({ userId }).onConflictDoNothing();
}
