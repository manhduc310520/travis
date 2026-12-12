import rawTokenMeta from 'antd/es/version/token-meta.json';
import rawTokenData from 'antd/es/version/token.json';
import tokenDocs from '../../locales/token-docs.json';
import { useDocsLocale } from '../../../../.storybook/locale';

export type GlobalTokenSource = 'seed' | 'map' | 'alias';

export interface GlobalTokenMeta {
  name: string;
  nameEn: string;
  desc: string;
  descEn: string;
  type: string;
  source: GlobalTokenSource;
}

export interface ComponentTokenMeta {
  source: string;
  token: string;
  type: string;
  desc: string;
  descEn: string;
  name: string;
  nameEn: string;
}

export interface VersionTokenMeta {
  global: Record<string, GlobalTokenMeta>;
  components: Record<string, ComponentTokenMeta[]>;
}

export type VersionTokenValue = string | number | boolean;

export interface ComponentTokenStatistic {
  global?: string[];
  component: Record<string, VersionTokenValue>;
}

export type VersionTokenStatistic = Record<string, ComponentTokenStatistic>;

// Token descriptions (descEn) in the docs language (Language toolbar), from locales/token-docs.json: VN has
// one per token; EN keeps the package's English description except where the file gives FABi's own text.
type TokenDocs = { global: Record<string, string>; components: Record<string, Record<string, string>> };
const docs = tokenDocs as unknown as Record<'vi' | 'en', TokenDocs>;
const describe = (meta: VersionTokenMeta, d: TokenDocs): VersionTokenMeta => ({
  global: Object.fromEntries(
    Object.entries(meta.global).map(([k, m]) => [k, { ...m, descEn: d.global[k] ?? m.descEn }]),
  ),
  components: Object.fromEntries(
    Object.entries(meta.components).map(([c, list]) => [
      c,
      list.map((m) => ({ ...m, descEn: d.components[c]?.[m.token] ?? m.descEn })),
    ]),
  ),
});
const tokenMetaByLocale = {
  vi: describe(rawTokenMeta as VersionTokenMeta, docs.vi),
  en: describe(rawTokenMeta as VersionTokenMeta, docs.en),
};

/** Token meta in the docs language. */
export const useTokenMeta = () => tokenMetaByLocale[useDocsLocale()];

/** Token names, types and sources (the same in both languages); descriptions in English. */
export const tokenMeta = tokenMetaByLocale.en;

export const tokenData = rawTokenData as VersionTokenStatistic;
