import { getCurrentVote, getUserVoteStatus } from '../db/queries';
import { cookies } from '#server/variables/cookies';

export default defineEventHandler(async (event) => {
  const userId = getCookie(event, cookies.user) ?? '';

  const currentVote = await getCurrentVote();
  const voteId = currentVote?.voteId ?? null;
  const showResult = currentVote?.showResult ?? false;

  const canUserVote = await getUserVoteStatus(userId, voteId ?? 0);

  return { voteId, showResult, hasVoted: !canUserVote };
});
