import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import React from 'react'

import '../styles/globals.sass'

interface Props {
	children: React.ReactNode
	params: {
		locale: string
	}
}

export default async function LocaleLayout({ children, params }: Props) {
	const messages = await getMessages()
	return (
		<html lang={params.locale}>
			<body>
				<NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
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
