import { defineHandler, getRouterParams } from 'nuxt/server';
import { errors } from '#server/variables/errors';
import { getVoteResult } from '#server/db/queries';
import { idSchema } from '#server/schemas/voteId';
import { voteResultSchema } from '#shared/schemas/voteResult';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));

  const voteResult = await getVoteResult(voteId);

  const firstRowOfResult = voteResult.at(0);
  if (!firstRowOfResult?.showResult) throw errors.notFound;

  const voteOptions = voteResult.map((item) => item.options).filter(Boolean);

  const formattedVoteResult = voteResultSchema.parse({ question: firstRowOfResult.question, options: voteOptions });

  return formattedVoteResult;
});
