import { defineHandler, getSession } from 'nuxt/server';
import { cachedCurrentVote } from '../utils/cache';
import { getUserVoteStatus } from '../db/queries';

export default defineHandler(async (event) => {
  const [{ id: userId }, currentVote] = await Promise.all([getSession(event), cachedCurrentVote()]);
  const voteId = currentVote?.voteId ?? null;
  const showResult = currentVote?.showResult ?? false;

  // don't execute db query if we're not going to find anything anyway
  const canUserVote = voteId ? await getUserVoteStatus(userId, voteId) : true;

  return { voteId, showResult, hasVoted: !canUserVote };
});
