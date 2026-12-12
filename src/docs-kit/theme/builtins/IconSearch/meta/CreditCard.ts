import { financial } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: [...financial],
  category: 'other',
} as const satisfies IconMetaSchema;
