import { z } from 'zod';

export const nonemptyStringSchema = z.string().nonempty();
