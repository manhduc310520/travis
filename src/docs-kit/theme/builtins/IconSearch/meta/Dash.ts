import { ellipsis } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: [...ellipsis],
  category: 'editor',
} as const satisfies IconMetaSchema;
