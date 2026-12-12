// The current locale and a few translated strings for the docs widgets. Messages come from
// locales/en-US.json by id; the docs language of the Language toolbar (.storybook/locale.tsx) shows them in
// Vietnamese where locales/vi-ui.json has a translation (keyed by the English text).
import type { ReactNode } from 'react'
import messages from './locales/en-US.json'
import viUi from './locales/vi-ui.json'
import { useDocsLocale } from '../../.storybook/locale'

export const useLocale = () => ({ id: 'en-US' })

type Values = Record<string, ReactNode>

const message = (vi: boolean, id: string, defaultMessage?: string, values?: Values) => {
  const en = (messages as Record<string, string>)[id] ?? defaultMessage ?? id
  const text = vi ? (viUi as Record<string, string>)[en] || en : en
  return values ? text.replace(/\{(\w+)\}/g, (all, k) => (k in values ? String(values[k]) : all)) : text
}

export function FormattedMessage({ id, defaultMessage, values }: { id: string; defaultMessage?: string; values?: Values }) {
  return <>{message(useDocsLocale() === 'vi', id, defaultMessage, values)}</>
}

export const useIntl = () => {
  const vi = useDocsLocale() === 'vi'
  return {
    locale: 'en-US',
    formatMessage: ({ id, defaultMessage }: { id: string; defaultMessage?: string }, values?: Values) => message(vi, id, defaultMessage, values),
  }
}
