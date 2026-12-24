import { getCurrentVote, getUserVoteStatus } from '../db/queries';

export default defineEventHandler(async (event) => {
  const userId = getCookie(event, 'user') ?? '';

  const currentVote = await getCurrentVote();
  const voteId = currentVote?.voteId ?? null;

  const canUserVote = await getUserVoteStatus(userId, voteId ?? 0);

  return { voteId, hasVoted: !canUserVote };
});
