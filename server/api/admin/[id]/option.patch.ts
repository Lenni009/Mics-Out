import { defineHandler, readValidatedBody } from 'nuxt/server';
import { updateVoteOption } from '#server/db/updates';
import { voteOptionSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const { optionId, optionText, optionImage } = await readValidatedBody(event, voteOptionSchema);

  await updateVoteOption(optionId, optionText, optionImage);
});
