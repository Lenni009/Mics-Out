import { and, count, desc, eq, isNull, or } from 'drizzle-orm';
import { ballots, config, voteOptions, votes } from './schema';
import { db } from './db';

// true: user can vote / false: user cannot vote
export async function getUserVoteStatus(userId: string, voteId: number) {
  const result = await db
    .select()
    .from(ballots)
    .where(and(eq(ballots.userId, userId), eq(ballots.voteId, voteId)));
  return !result.length;
}

// true: vote is open / false: vote is closed
export async function getVoteOpenStatus(voteId: number) {
  const result = await db
    .select()
    .from(votes)
    .where(and(eq(votes.voteId, voteId), eq(votes.isOpen, true), eq(votes.isDeleted, false)));
  return Boolean(result.length);
}

export async function getCurrentVote() {
  const result = await db
    .select({ voteId: votes.voteId, showResult: votes.showResult })
    .from(votes)
    .where(and(or(eq(votes.isOpen, true), eq(votes.showResult, true)), eq(votes.isDeleted, false)))
    .orderBy(desc(votes.voteId))
    .limit(1);
  return result.at(0);
}

export async function getVoteDetails(voteId: number) {
  const result = await db
    .select({
      isOpen: votes.isOpen,
      question: votes.question,
      options: {
        optionId: voteOptions.optionId,
        optionText: voteOptions.optionText,
        optionImage: voteOptions.optionImage,
      },
    })
    .from(votes)
    .leftJoin(voteOptions, eq(votes.voteId, voteOptions.voteId))
    .where(and(eq(votes.voteId, voteId), eq(votes.isDeleted, false), eq(voteOptions.isDeleted, false)));
  return result;
}

export async function getVoteResult(voteId: number) {
  const result = await db
    .select({
      showResult: votes.showResult,
      question: votes.question,
      options: {
        optionId: voteOptions.optionId,
        optionText: voteOptions.optionText,
        optionImage: voteOptions.optionImage,
        voteCount: count(ballots.vote),
      },
    })
    .from(votes)
    .leftJoin(voteOptions, eq(votes.voteId, voteOptions.voteId))
    .leftJoin(ballots, eq(voteOptions.optionId, ballots.vote))
    .where(and(eq(votes.voteId, voteId), eq(votes.isDeleted, false), eq(voteOptions.isDeleted, false)))
    .groupBy(votes.question, voteOptions.optionId, voteOptions.optionText, voteOptions.optionImage);
  return result;
}

export async function getAllVoteData() {
  const result = await db
    .select({
      voteId: votes.voteId,
      isOpen: votes.isOpen,
      showResult: votes.showResult,
      question: votes.question,
      optionId: voteOptions.optionId,
      optionText: voteOptions.optionText,
      optionImage: voteOptions.optionImage,
    })
    .from(votes)
    .leftJoin(voteOptions, eq(votes.voteId, voteOptions.voteId))
    .where(and(eq(votes.isDeleted, false), or(eq(voteOptions.isDeleted, false), isNull(voteOptions.isDeleted))));
  return result;
}

export async function getVotesWithBallots() {
  const result = await db.select({ voteId: ballots.voteId }).from(ballots).groupBy(ballots.voteId);
  return result;
}

export async function getConfig() {
  const result = await db.select().from(config);
  return result.at(0);
}

export async function getVoteForOption(optionId: number) {
  const result = await db
    .select({
      voteId: votes.voteId,
      isOpen: votes.isOpen,
      showResult: votes.showResult,
      isDeleted: votes.isDeleted,
    })
    .from(votes)
    .leftJoin(voteOptions, eq(voteOptions.voteId, votes.voteId))
    .where(eq(voteOptions.optionId, optionId));
  return result.at(0);
}

export async function getVote(voteId: number) {
  const result = await db.select().from(votes).where(eq(votes.voteId, voteId));
  return result.at(0);
}
