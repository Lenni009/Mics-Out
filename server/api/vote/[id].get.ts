import { defineHandler, getRouterParams, getSession } from 'nuxt/server';
import { getUserVoteStatus, getVoteDetails } from '#server/db/queries';
import { errors } from '#server/variables/errors';
import { idSchema } from '#server/schemas/voteId';
import { voteDetailsSchema } from '#shared/schemas/voteDetails';

export default defineHandler(async (event) => {
  const session = await getSession(event);
  const userId = session.id;

  const { id: voteId } = idSchema.parse(getRouterParams(event));

  // check that user is eligible and vote is open
  const [voteDetails, canUserVote] = await Promise.all([
    getVoteDetails(voteId),
    getUserVoteStatus(userId, voteId ?? 0),
  ]);

  const firstRowOfDetails = voteDetails.at(0);
  if (!firstRowOfDetails?.isOpen) throw errors.notFound;
  if (!canUserVote) throw errors.forbidden;

  const voteOptions = voteDetails.map((item) => item.options).filter(Boolean);

  const formattedVoteDetails = voteDetailsSchema.parse({ question: firstRowOfDetails.question, options: voteOptions });

  return formattedVoteDetails;
});
