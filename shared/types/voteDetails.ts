import { z } from 'zod';

export const voteDetailsSchema = z.object({
  question: z.string(),
  options: z
    .object({
      optionId: z.int().positive(),
      optionText: z.string(),
      optionImage: z.string().nullable(),
    })
    .array(),
});
export type VoteDetailsSchema = z.infer<typeof voteDetailsSchema>;
