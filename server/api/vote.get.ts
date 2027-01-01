import { cachedConfig, cachedCurrentVote } from '../utils/cache';
import { defineHandler, getSession, useRuntimeConfig } from 'nuxt/server';
import { getUserVoteStatus } from '../db/queries';

export default defineHandler(async (event) => {
  const [{ id: userId }, currentVote, config] = await Promise.all([
    getSession(event),
    cachedCurrentVote(),
    cachedConfig(),
  ]);
  const voteId = currentVote?.voteId ?? null;
  const showResult = currentVote?.showResult ?? false;

  const { defaultRefreshInterval } = useRuntimeConfig();
  const pollingInterval = config?.pollingInterval ?? defaultRefreshInterval;

  // don't execute db query if we're not going to find anything anyway
  const canUserVote = voteId ? await getUserVoteStatus(userId, voteId) : true;

  return { voteId, showResult, hasVoted: !canUserVote, interval: pollingInterval };
});
