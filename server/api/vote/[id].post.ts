import { defineHandler, getRouterParams, getSession, readValidatedBody } from 'nuxt/server';
import { getUserVoteStatus, getVoteOpenStatus } from '#server/db/queries';
import { idSchema, voteOptionSchema } from '#server/schemas/voteId';
import { addUser } from '../../db/inserts';
import { addVote } from '../../db/updates';
import { errors } from '#server/variables/errors';

export default defineHandler(async (event) => {
  const [{ id: userId }, { voteOption }] = await Promise.all([
    getSession(event),
    readValidatedBody(event, voteOptionSchema),
  ]);

  const { id: voteId } = idSchema.parse(getRouterParams(event));

  const [canUserVote, isVoteOpen] = await Promise.all([
    // check that user is eligible and vote is open
    getUserVoteStatus(userId, voteId),
    getVoteOpenStatus(voteId),
    // add user to db
    addUser(userId),
  ]);

  if (!canUserVote || !isVoteOpen) throw errors.forbidden;

  await addVote(userId, voteId, voteOption);
});
