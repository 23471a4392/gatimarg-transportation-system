import { GATIMARG_DICTIONARIES, type GatiMargDictionary, type SupportedLocale } from './dictionaries';

export type DictKey = keyof GatiMargDictionary;

export function resolveLocale(raw: string | null | undefined): SupportedLocale {
  const code = (raw || '').trim().toLowerCase().slice(0, 2);
  if (code === 'te') return 'te';
  if (code === 'hi') return 'hi';
  return 'en';
}

export function translate(locale: SupportedLocale, key: DictKey, params?: Record<string, string | number>): string {
  const template = GATIMARG_DICTIONARIES[locale]?.[key] ?? GATIMARG_DICTIONARIES.en[key];
  if (!params) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_m, k: string) =>
    Object.prototype.hasOwnProperty.call(params, k) ? String(params[k]) : `{${k}}`
  );
}
