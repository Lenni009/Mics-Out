import { defineCachedFunction } from 'nitro/cache';
import { getCurrentVote } from '../db/queries';

export const cachedCurrentVote = defineCachedFunction(async () => await getCurrentVote(), {
  maxAge: 3,
  name: 'currentVote',
});
