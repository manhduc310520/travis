import { check } from './tags';
import type { IconMetaSchema } from './tags';

export default {
  tags: [...check, 'time', 'clock', 'calendar'],
  category: 'other',
} as const satisfies IconMetaSchema;
