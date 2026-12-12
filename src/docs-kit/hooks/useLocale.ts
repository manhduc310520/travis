import { useCallback } from 'react';
import { useLocale as useIntlLocale } from '../intl';
import viUi from '../locales/vi-ui.json';
import { useDocsLocale } from '../../../.storybook/locale';

export interface LocaleMap<
  K extends PropertyKey = PropertyKey,
  V extends string | ((...params: any[]) => string) = string,
> {
  cn?: Record<K, V>;
  en: Record<K, V>;
}

const useLocale = <
  K extends PropertyKey = PropertyKey,
  V extends string | ((...params: any[]) => string) = string,
>(
  localeMap?: LocaleMap<K, V>,
): [Record<K, V>, 'cn' | 'en'] => {
  const { id } = useIntlLocale();
  // The docs language (Language toolbar, .storybook/locale.tsx). VN overlays Vietnamese on the English UI
  // strings of the docs widgets and Semantic DOM demos (locales/vi-ui.json, keyed by the English text);
  // EN keeps the English strings.
  const docsLocale = useDocsLocale();
  const localeType = id === 'zh-CN' ? 'cn' : 'en';
  const strings = localeMap?.[localeType] ?? ({} as Record<K, V>);
  if (localeType === 'en' && docsLocale === 'vi') {
    const out = {} as Record<K, V>;
    for (const [k, v] of Object.entries(strings) as [K, V][]) {
      out[k] = typeof v === 'string' ? (((viUi as Record<string, string>)[v] || v) as V) : v;
    }
    return [out, localeType] as const;
  }
  return [strings, localeType] as const;
};

/**
 * One English UI string of a widget outside a locale map (SVG titles, token names in TokenCompare, tooltips,
 * copy messages) in the docs language, with the same overlay as useLocale. `{name}` placeholders take
 * `params` (values such as a colour, not translated): t('Copied: {value}', { value }).
 */
export const useUiText = () => {
  const vi = useDocsLocale() === 'vi';
  return useCallback(
    (s: string, params?: Record<string, string | number>) => {
      const text = vi ? (viUi as Record<string, string>)[s] || s : s;
      return params ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m)) : text;
    },
    [vi],
  );
};

export default useLocale;
