import { and, eq, ne } from 'drizzle-orm';
import { users, votes } from './schema';
import { db } from './db';

// true: user can vote / false: user cannot vote
export async function getUserVoteStatus(userId: string, voteId: number) {
  const result = await db
    .select()
    .from(users)
    .where(and(eq(users.userId, userId), ne(users.lastVotedIn, voteId)));
  return Boolean(result.length);
}

// true: vote is open / false: vote is closed
export async function getVoteOpenStatus(voteId: number) {
  const result = await db
    .select()
    .from(votes)
    .where(and(eq(votes.voteId, voteId), eq(votes.isOpen, true)));
  return Boolean(result.length);
}
