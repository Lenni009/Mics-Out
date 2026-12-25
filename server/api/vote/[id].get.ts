import { getUserVoteStatus, getVoteDetails } from '#server/db/queries';
import { cookies } from '#server/variables/cookies';
import { errors } from '#server/variables/errors';
import { voteDetailsSchema } from '#shared/types/voteDetails';

export default defineEventHandler(async (event) => {
  const userId = getCookie(event, cookies.user) ?? '';
  const { id: voteId } = await getValidatedRouterParams(event, Id.parse);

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
