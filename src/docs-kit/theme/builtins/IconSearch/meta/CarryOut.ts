import { check } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: check,
  category: 'other',
} as const satisfies IconMetaSchema;
