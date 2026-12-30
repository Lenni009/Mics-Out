import { defineHandler, readValidatedBody } from 'nuxt/server';
import { updateVoteOption } from '#server/db/updates';
import { voteOptionSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const options = await readValidatedBody(event, voteOptionSchema.array());

  const promises = options.map(({ optionId, optionText, optionImage }) =>
    updateVoteOption(optionId, optionText, optionImage),
  );
  await Promise.all(promises);
});
