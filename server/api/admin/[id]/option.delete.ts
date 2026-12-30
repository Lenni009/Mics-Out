import { defineHandler, getRouterParams } from 'nuxt/server';
import { idSchema } from '#server/schemas/voteId';
import { removeVoteOption } from '#server/db/updates';

export default defineHandler(async (event) => {
  const { id: optionId } = idSchema.parse(getRouterParams(event));

  await removeVoteOption(optionId);
});
