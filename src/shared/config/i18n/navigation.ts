// import {createSharedPathnamesNavigation} from 'next-intl/navigation';
// import {locales, /* ... */} from './config';
// export const {Link, redirect, usePathname, useRouter} =
//   createSharedPathnamesNavigation({locales, /* ... */});
import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'

import { defaultLocale, locales } from './config'

export const routing = defineRouting({
	locales,
	defaultLocale
})

export const {
	Link: LocaleLink,
	redirect: localeRedirect,
	usePathname: useLocalePathname,
	useRouter: useLocaleRouter
} = createNavigation(routing)
