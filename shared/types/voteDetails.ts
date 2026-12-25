import { z } from 'zod';

export const voteOptionSchema = z.object({
  optionId: z.int().positive(),
  optionText: z.string(),
  optionImage: z.string().nullable(),
});

export const voteDetailsSchema = z.object({
  question: z.string(),
  options: voteOptionSchema.array(),
});
export type VoteDetailsSchema = z.infer<typeof voteDetailsSchema>;
