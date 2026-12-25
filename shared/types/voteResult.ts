import { voteOptionSchema } from './voteDetails';
import { z } from 'zod';

export const voteResultSchema = z.object({
  question: z.string(),
  options: voteOptionSchema.safeExtend({ voteCount: z.int().nonnegative() }).array(),
});
