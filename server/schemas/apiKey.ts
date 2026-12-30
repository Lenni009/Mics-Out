import { nonemptyStringSchema } from '#shared/schemas/nonemptyString';
import { z } from 'zod';

export const apiKeyQueryParamSchema = z.object({ key: nonemptyStringSchema });
