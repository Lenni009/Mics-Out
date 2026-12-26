import { z } from 'zod';

const idNumberSchema = z.coerce.number().int().positive();
export const idSchema = z.object({ id: idNumberSchema });
export const voteOptionSchema = z.object({ voteOption: idNumberSchema });
