import { db } from './db';
import { eq } from 'drizzle-orm';
import { users } from './schema';

export async function addVote(userId: string, voteId: number) {
  await db.update(users).set({ lastVotedIn: voteId }).where(eq(users.userId, userId));
}
