import { getConfig, getCurrentVote, getVoteDetails, getVoteResult } from '../db/queries';
import { defineCachedFunction } from 'nitro/cache';

export const cachedCurrentVote = defineCachedFunction(async () => await getCurrentVote(), {
  maxAge: 2,
  name: 'currentVote',
});

export const cachedVoteDetails = defineCachedFunction(async (voteId: number) => await getVoteDetails(voteId), {
  maxAge: 3,
  name: 'voteDetails',
  getKey: (voteId) => voteId.toString(),
});

export const cachedVoteResult = defineCachedFunction(async (voteId: number) => await getVoteResult(voteId), {
  maxAge: 3,
  name: 'voteResult',
  getKey: (voteId) => voteId.toString(),
});

export const cachedConfig = defineCachedFunction(async () => await getConfig(), {
  maxAge: 6,
  name: 'config',
});
