import { defineHandler, readValidatedBody } from 'nuxt/server';
import { getVoteForOption, getVotesWithBallots } from '#server/db/queries';
import { errors } from '#server/variables/errors';
import { updateVoteOption } from '#server/db/updates';
import { voteOptionSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const [options, startedVotes] = await Promise.all([
    readValidatedBody(event, voteOptionSchema.array()),
    getVotesWithBallots(),
  ]);

  const votes = await Promise.all(options.map(({ optionId }) => getVoteForOption(optionId)));
  const startedVoteIds = new Set(startedVotes.map(({ voteId }) => voteId));

  // don't allow editing options for running or past votes
  const haveSomeStarted = votes.some(
    (vote) => !vote || startedVoteIds.has(vote.voteId) || vote.isOpen || vote.showResult,
  );

  if (haveSomeStarted) throw errors.forbidden;

  const promises = options.map(({ optionId, optionText, optionImage }) =>
    updateVoteOption(optionId, optionText, optionImage),
  );
  await Promise.all(promises);
});
