import { defineHandler, getRouterParams, readValidatedBody } from 'nuxt/server';
import { addVoteOption } from '#server/db/inserts';
import { idSchema } from '#server/schemas/voteId';
import { voteOptionSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));
  const options = await readValidatedBody(event, voteOptionSchema.omit({ optionId: true }).array());

  const promises = options.map((option) => addVoteOption(voteId, option));
  await Promise.all(promises);
});
