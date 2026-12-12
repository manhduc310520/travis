import { check } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: [...check],
  category: 'suggestion',
} as const satisfies IconMetaSchema;
