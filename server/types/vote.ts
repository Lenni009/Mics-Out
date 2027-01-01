import type { voteSchema } from '../schemas/vote';
import type { z } from 'zod';

export type Vote = z.infer<typeof voteSchema>;
