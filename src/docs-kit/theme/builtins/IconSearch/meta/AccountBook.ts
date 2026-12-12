import { financial } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: [...financial, 'ledger'],
  category: 'other',
} as const satisfies IconMetaSchema;
