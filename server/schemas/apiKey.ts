import { z } from 'zod';

export const apiKeySchema = z.string().nonempty();
export const apiKeyQueryParamSchema = z.object({ key: apiKeySchema });
