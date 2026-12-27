import { defineHandler, getSession } from 'nuxt/server';
import { getCurrentVote, getUserVoteStatus } from '../db/queries';

export default defineHandler(async (event) => {
  const [{ id: userId }, currentVote] = await Promise.all([getSession(event), getCurrentVote()]);
  const voteId = currentVote?.voteId ?? null;
  const showResult = currentVote?.showResult ?? false;

  const canUserVote = await getUserVoteStatus(userId, voteId ?? 0);

  return { voteId, showResult, hasVoted: !canUserVote };
});
