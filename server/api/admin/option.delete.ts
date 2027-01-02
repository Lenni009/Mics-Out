import { defineHandler, readValidatedBody } from 'nuxt/server';
import { getVoteForOption, getVotesWithBallots } from '#server/db/queries';
import { errors } from '#server/variables/errors';
import { idSchema } from '#server/schemas/voteId';
import { removeVoteOption } from '#server/db/updates';
import { z } from 'zod';

export default defineHandler(async (event) => {
  const [optionIds, startedVotes] = await Promise.all([
    readValidatedBody(event, z.output(idSchema.shape.id).array()),
    getVotesWithBallots(),
  ]);

  const votes = await Promise.all(optionIds.map((id) => getVoteForOption(id)));
  const startedVoteIds = new Set(startedVotes.map(({ voteId }) => voteId));

  // don't allow deleting options for running or past votes
  const haveSomeStarted = votes.some(
    (vote) => !vote || startedVoteIds.has(vote.voteId) || vote.isOpen || vote.showResult,
  );

  if (haveSomeStarted) throw errors.forbidden;

  const promises = optionIds.map((id) => removeVoteOption(id));
  await Promise.all(promises);
});
