// this route is intended to be queried by vMix to populate stream graphics

import { defineHandler, getValidatedQuery, useRuntimeConfig } from 'nuxt/server';
import { getCurrentVote, getVoteResult } from '../../db/queries';
import { apiKeyQueryParamSchema } from '../../schemas/apiKey';
import { cachedConfig } from '#server/utils/cache';
import { errors } from '../../variables/errors';

export default defineHandler(async (event) => {
  const [{ key: apiKey }, config] = await Promise.all([
    getValidatedQuery(event, apiKeyQueryParamSchema),
    cachedConfig(),
  ]);

  const expectedApiKey = config?.apiKey ?? useRuntimeConfig().apiKey;

  if (apiKey !== expectedApiKey) throw errors.unauthorized;

  const currentVote = await getCurrentVote();
  if (!currentVote) return [];

  const voteId = currentVote.voteId;

  const voteResult = await getVoteResult(voteId);

  const totalVoteCount = voteResult.reduce((sum, { options }) => sum + (options?.voteCount ?? 0), 0);

  const voteOptionResults = voteResult.map(({ options }) => ({
    text: options?.optionText,
    percent: ((options?.voteCount ?? 0) / totalVoteCount) * 100,
  }));

  return voteOptionResults;
});
