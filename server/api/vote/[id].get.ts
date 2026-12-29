import { defineHandler, getRouterParams, getSession } from 'nuxt/server';
import { cachedVoteDetails } from '#server/utils/cache';
import { errors } from '#server/variables/errors';
import { getUserVoteStatus } from '#server/db/queries';
import { idSchema } from '#server/schemas/voteId';
import { voteDetailsSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const { id: voteId } = idSchema.parse(getRouterParams(event));

  const [{ id: userId }, voteDetails] = await Promise.all([getSession(event), cachedVoteDetails(voteId)]);

  // don't execute db query if we're not going to find anything anyway
  const canUserVote = voteId ? await getUserVoteStatus(userId, voteId) : true;

  const firstRowOfDetails = voteDetails.at(0);
  if (!firstRowOfDetails?.isOpen) throw errors.notFound;
  if (!canUserVote) throw errors.forbidden;

  const voteOptions = voteDetails.map((item) => item.options).filter(Boolean);

  const formattedVoteDetails = voteDetailsSchema.parse({ question: firstRowOfDetails.question, options: voteOptions });

  return formattedVoteDetails;
});
