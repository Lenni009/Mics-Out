import { voteOptions, votes } from '../db/schema';
import { createSelectSchema } from 'drizzle-zod';

export const votesSelectSchema = createSelectSchema(votes);
export const voteOptionsSelectSchema = createSelectSchema(voteOptions);
