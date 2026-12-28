// this route is intended to be queried by vMix to populate stream graphics

import { defineHandler, getValidatedQuery, useRuntimeConfig } from 'nuxt/server';
import { getCurrentVote, getVoteResult } from '../../db/queries';
import { apiKeyQueryParamSchema } from '../../schemas/apiKey';
import { errors } from '../../variables/errors';

export default defineHandler(async (event) => {
  const config = useRuntimeConfig();
  const expectedApiKey = config.apiKey;

  const { key: apiKey } = await getValidatedQuery(event, apiKeyQueryParamSchema);

  if (apiKey !== expectedApiKey) throw errors.unauthorized;

  const currentVote = await getCurrentVote();
  if (!currentVote) throw errors.notFound;

  const voteId = currentVote.voteId;

  const voteResult = await getVoteResult(voteId);

  const totalVoteCount = voteResult.reduce((sum, { options }) => sum + (options?.voteCount ?? 0), 0);

  const voteOptionResults = voteResult.map(({ options }) => ({
    text: options?.optionText,
    percent: ((options?.voteCount ?? 0) / totalVoteCount) * 100,
  }));

  return voteOptionResults;
});
