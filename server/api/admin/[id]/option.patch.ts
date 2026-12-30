import { defineHandler, getRouterParams, readValidatedBody } from 'nuxt/server';
import { idSchema } from '#server/schemas/voteId';
import { updateVoteOption } from '#server/db/updates';
import { voteOptionSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const { id: optionId } = idSchema.parse(getRouterParams(event));
  const { optionText, optionImage } = await readValidatedBody(event, voteOptionSchema.omit({ optionId: true }));

  await updateVoteOption(optionId, optionText, optionImage);
});
