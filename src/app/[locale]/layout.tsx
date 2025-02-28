import type { Metadata } from 'next'
import { getLocale, getMessages, getTimeZone } from 'next-intl/server'
import React from 'react'

import { RootHead } from './head'
import { Providers } from './providers'

import '../styles/globals.sass'

interface Props {
	children: React.ReactNode
	params: {
		locale: string
	}
}

export default async function LocaleLayout({ children, params }: Props) {
	const messages = await getMessages()
	const locale = await getLocale()
	const timeZone = await getTimeZone()

	return (
		<html lang={locale}>
			<RootHead />
			<body className='scrollbar-2'>
				<Providers
					intl={{
						timeZone,
						messages,
						locale
					}}
				>
					{children}
				</Providers>
			</body>
		</html>
	)
}

export const metadata: Metadata = {
	title: {
		template: '%s - TastyRock',
		default: 'TastyRock'
	},
	description: 'TastyRock project, CS2, Counter Strike 2, Dota 2',
	icons: {
		icon: '/favicon.png'
	}
}
