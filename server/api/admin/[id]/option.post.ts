import { defineHandler, getRouterParams, readValidatedBody } from 'nuxt/server';
import { addVoteOption } from '#server/db/inserts';
import { idSchema } from '#server/schemas/voteId';
import { voteOptionSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));
  const option = await readValidatedBody(event, voteOptionSchema.omit({ optionId: true }));

  await addVoteOption(voteId, option);
});
