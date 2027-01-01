import { defineHandler, readValidatedBody } from 'nuxt/server';
import { addVote } from '#server/db/inserts';
import { nonemptyStringSchema } from '#shared/schemas/nonemptyString';
import { z } from 'zod';

export default defineHandler(async (event) => {
  const { question } = await readValidatedBody(event, z.object({ question: nonemptyStringSchema }));

  await addVote(question);
});
