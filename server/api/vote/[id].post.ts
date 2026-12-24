import { Id, VoteOptionSchema } from '#server/types/voteId';
import { getUserVoteStatus, getVoteOpenStatus } from '#server/db/queries';
import { addUser } from '../../db/inserts';
import { addVote } from '../../db/updates';
import { errors } from '#server/variables/errors';

export default defineEventHandler(async (event) => {
  const userId = getCookie(event, 'user') ?? crypto.randomUUID();

  const [{ id: voteId }, { voteOption }] = await Promise.all([
    getValidatedRouterParams(event, Id.parse),
    readValidatedBody(event, VoteOptionSchema.parse),
    addUser(userId),
  ]);

  setCookie(event, 'user', userId, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
  });

  // check that user is eligible and vote is open
  const [canUserVote, isVoteOpen] = await Promise.all([getUserVoteStatus(userId, voteId), getVoteOpenStatus(voteId)]);

  if (!canUserVote || !isVoteOpen) throw errors.forbidden;

  await addVote(userId, voteId, voteOption);
});
