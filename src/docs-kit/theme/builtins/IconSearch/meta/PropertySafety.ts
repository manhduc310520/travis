import { financial } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: [...financial, 'safety', 'protection', 'security', 'shield'],
  category: 'other',
} as const satisfies IconMetaSchema;
