import { z } from 'zod';

const identifier = (label: string) =>
  z
    .string({ error: `${label} is required` })
    .min(1, `${label} is required`)
    .max(200, `${label} is too long`)
    .regex(/^[^\u0000-\u001f\u007f]+$/, `${label} contains invalid characters`);

export const guideRouteParamsSchema = z.object({
  id: identifier('Campaign id'),
  chapterId: identifier('Chapter id'),
});
