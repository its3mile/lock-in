import * as z from 'zod';

export const exerciseIdsSchema = z.array(z.string()).nonempty('Choose at least one exercise');
