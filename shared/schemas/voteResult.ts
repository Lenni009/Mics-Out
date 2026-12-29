import { voteDetailsSchema, voteOptionSchema } from './voteDetails';
import { z } from 'zod';

export const voteResultSchema = voteDetailsSchema.safeExtend({
  options: voteOptionSchema.safeExtend({ voteCount: z.int().nonnegative() }).array(),
});
