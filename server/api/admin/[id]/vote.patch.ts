import { defineHandler, getRouterParams, readValidatedBody } from 'nuxt/server';
import { idSchema } from '#server/schemas/voteId';
import { nonemptyStringSchema } from '#shared/schemas/nonemptyString';
import { setVoteQuestion } from '#server/db/updates';
import { z } from 'zod';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));
  const { question } = await readValidatedBody(event, z.object({ question: nonemptyStringSchema }));

  await setVoteQuestion(voteId, question);
});
