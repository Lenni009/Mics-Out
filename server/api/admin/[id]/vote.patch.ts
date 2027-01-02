import { defineHandler, getRouterParams, readValidatedBody } from 'nuxt/server';
import { getVote, getVotesWithBallots } from '#server/db/queries';
import { errors } from '#server/variables/errors';
import { idSchema } from '#server/schemas/voteId';
import { nonemptyStringSchema } from '#shared/schemas/nonemptyString';
import { setVoteQuestion } from '#server/db/updates';
import { z } from 'zod';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));
  const [{ question }, startedVotes, voteDetails] = await Promise.all([
    readValidatedBody(event, z.object({ question: nonemptyStringSchema })),
    getVotesWithBallots(),
    getVote(voteId),
  ]);

  if (
    !voteDetails ||
    voteDetails.isOpen ||
    voteDetails.showResult ||
    startedVotes.map((vote) => vote.voteId).includes(voteId)
  ) {
    throw errors.forbidden;
  }

  await setVoteQuestion(voteId, question);
});
