import { nonemptyStringSchema } from './nonemptyString';
import { z } from 'zod';

export const voteOptionSchema = z.object({
  optionId: z.int().positive(),
  optionText: nonemptyStringSchema,
  optionImage: nonemptyStringSchema.nullable(),
});

export const voteDetailsSchema = z.object({
  question: nonemptyStringSchema,
  options: voteOptionSchema.array(),
});
