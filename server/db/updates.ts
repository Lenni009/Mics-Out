import { ballots } from './schema';
import { db } from './db';

export async function addVote(userId: string, voteId: number, vote: number) {
  await db.insert(ballots).values({ userId, voteId, vote }).onConflictDoNothing();
}
