import { getUserVoteStatus, getVoteOpenStatus } from '#server/db/queries';
import { Id } from '#server/types/voteId';
import { addUser } from '../../db/inserts';
import { addVote } from '../../db/updates';
import { errors } from '#server/variables/errors';

export default defineEventHandler(async (event) => {
  const userId = getCookie(event, 'user') ?? crypto.randomUUID();

  const [{ id: voteId }, { id: voteOption }] = await Promise.all([
    getValidatedRouterParams(event, Id.parse),
    readValidatedBody(event, Id.parse),
    addUser(userId),
  ]);

  setCookie(event, 'user', userId);

  // check that user is eligible and vote is open
  const [canUserVote, isVoteOpen] = await Promise.all([getUserVoteStatus(userId, voteId), getVoteOpenStatus(voteId)]);

  if (!canUserVote || !isVoteOpen) throw errors.forbidden;

  await addVote(userId, voteId, voteOption);
});
