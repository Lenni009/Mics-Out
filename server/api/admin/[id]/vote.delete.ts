import { defineHandler, getRouterParams } from 'nuxt/server';
import { getVote, getVotesWithBallots } from '#server/db/queries';
import { errors } from '#server/variables/errors';
import { idSchema } from '#server/schemas/voteId';
import { removeVote } from '#server/db/updates';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));
  const [startedVotes, voteDetails] = await Promise.all([getVotesWithBallots(), getVote(voteId)]);

  if (
    !voteDetails ||
    voteDetails.isOpen ||
    voteDetails.showResult ||
    startedVotes.map((vote) => vote.voteId).includes(voteId)
  ) {
    throw errors.forbidden;
  }

  await removeVote(voteId);
});
