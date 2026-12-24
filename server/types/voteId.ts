import { z } from 'zod';

export const IdNumber = z.coerce.number().int().positive();
export const Id = z.object({ id: IdNumber });
export const VoteOptionSchema = z.object({ voteOption: IdNumber });
