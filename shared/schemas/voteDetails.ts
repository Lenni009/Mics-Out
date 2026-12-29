import { z } from 'zod';

export const voteOptionSchema = z.object({
  optionId: z.int().positive(),
  optionText: z.string().nonempty(),
  optionImage: z.string().nullable(),
});

export const voteDetailsSchema = z.object({
  question: z.string().nonempty(),
  options: voteOptionSchema.array(),
});
