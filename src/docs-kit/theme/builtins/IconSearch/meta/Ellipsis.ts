import { ellipsis } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: [...ellipsis],
  category: 'other',
} as const satisfies IconMetaSchema;
