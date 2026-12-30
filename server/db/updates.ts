import { voteOptions, votes } from './schema';
import { db } from './db';
import { eq } from 'drizzle-orm';

export async function setVoteStatus(voteId: number, isOpen: boolean, showResult: boolean) {
  await db.update(votes).set({ isOpen, showResult }).where(eq(votes.voteId, voteId));
}

export async function setVoteQuestion(voteId: number, question: string) {
  await db.update(votes).set({ question }).where(eq(votes.voteId, voteId));
}

export async function updateVoteOption(optionId: number, text: string, image: string | null) {
  await db.update(voteOptions).set({ optionText: text, optionImage: image }).where(eq(voteOptions.optionId, optionId));
}

export async function removeVote(voteId: number) {
  await db.update(votes).set({ isDeleted: true }).where(eq(votes.voteId, voteId));
}

export async function removeVoteOption(optionId: number) {
  await db.update(voteOptions).set({ isDeleted: true }).where(eq(voteOptions.optionId, optionId));
}
