import { voteOptionsSelectSchema, votesSelectSchema } from './dbSchema';

export const VoteDetailsSchema = votesSelectSchema.pick({ question: true }).extend({
  options: voteOptionsSelectSchema.omit({ voteId: true }).array(),
});
