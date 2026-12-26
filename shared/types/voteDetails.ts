import type { z } from 'zod';

export type VoteDetailsSchema = z.infer<typeof voteDetailsSchema>;
