import { ballots, users, voteOptions, votes } from './schema';
import { db } from './db';

export async function addUser(userId: string) {
  await db.insert(users).values({ userId }).onConflictDoNothing();
}

export async function addBallot(userId: string, voteId: number, vote: number) {
  await db.insert(ballots).values({ userId, voteId, vote }).onConflictDoNothing();
}

export async function addVote(question: string) {
  await db.insert(votes).values({ question });
}

export async function addVoteOption(voteId: number, option: { text: string; image?: string }) {
  await db.insert(voteOptions).values({ voteId, optionText: option.text, optionImage: option.image ?? null });
}
