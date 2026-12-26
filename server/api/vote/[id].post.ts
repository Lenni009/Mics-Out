import { getUserVoteStatus, getVoteOpenStatus } from '#server/db/queries';
import { idSchema, voteOptionSchema } from '#server/schemas/voteId';
import { addUser } from '../../db/inserts';
import { addVote } from '../../db/updates';
import { cookies } from '#server/variables/cookies';
import { errors } from '#server/variables/errors';

export default defineEventHandler(async (event) => {
  const userId = getCookie(event, cookies.user) ?? crypto.randomUUID();

  const [{ id: voteId }, { voteOption }] = await Promise.all([
    getValidatedRouterParams(event, idSchema.parse),
    readValidatedBody(event, voteOptionSchema.parse),
    addUser(userId),
  ]);

  setCookie(event, cookies.user, userId, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
  });

  // check that user is eligible and vote is open
  const [canUserVote, isVoteOpen] = await Promise.all([getUserVoteStatus(userId, voteId), getVoteOpenStatus(voteId)]);

  if (!canUserVote || !isVoteOpen) throw errors.forbidden;

  await addVote(userId, voteId, voteOption);
});
