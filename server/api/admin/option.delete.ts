import { defineHandler, readValidatedBody } from 'nuxt/server';
import { idSchema } from '#server/schemas/voteId';
import { removeVoteOption } from '#server/db/updates';
import { z } from 'zod';

export default defineHandler(async (event) => {
  const optionIds = await readValidatedBody(event, z.output(idSchema.shape.id).array());

  const promises = optionIds.map((id) => removeVoteOption(id));
  await Promise.all(promises);
});
