export type LocaleType = (typeof locales)[number]

export const locales = ['en', 'ru'] as const
export const defaultLocale: LocaleType = 'en'
