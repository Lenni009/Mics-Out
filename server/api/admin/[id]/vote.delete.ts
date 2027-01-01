import { defineHandler, getRouterParams } from 'nuxt/server';
import { idSchema } from '#server/schemas/voteId';
import { removeVote } from '#server/db/updates';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));

  await removeVote(voteId);
});
