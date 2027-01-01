import type { voteOptionSchema } from '../schemas/voteDetails';
import type { z } from 'zod';

export type VoteOption = z.infer<typeof voteOptionSchema>;
