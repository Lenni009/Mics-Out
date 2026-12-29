import { voteDetailsSchema } from '#shared/schemas/voteDetails';
import { z } from 'zod';

export const voteSchema = voteDetailsSchema.safeExtend({
  voteId: z.int().positive(),
  isOpen: z.boolean(),
  showResult: z.boolean(),
  hasStarted: z.boolean(),
});
