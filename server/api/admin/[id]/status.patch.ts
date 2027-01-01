import { defineHandler, getRouterParams, readValidatedBody } from 'nuxt/server';
import { idSchema } from '#server/schemas/voteId';
import { setVoteStatus } from '#server/db/updates';
import { voteSchema } from '#server/schemas/vote';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));
  const status = await readValidatedBody(event, voteSchema.pick({ isOpen: true, showResult: true }));

  await setVoteStatus(voteId, status);
});
