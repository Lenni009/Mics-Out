import type { z } from 'zod';

export type VoteResultSchema = z.infer<typeof voteResultSchema>;
