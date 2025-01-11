'use client'

import { NextUIProvider } from '@nextui-org/react'
import { AbstractIntlMessages, NextIntlClientProvider } from 'next-intl'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import React from 'react'
import { HydrationProvider } from 'react-hydration-provider'

import AppQueryClientProvider from '@/shared/config/api/queryClient'

import { MediaProvider } from './MediaProvider'

interface Props {
	children: React.ReactNode
	messages: AbstractIntlMessages
	locale: string
}

export const Providers = ({ children, messages, locale }: Props) => {
	return (
		<AppQueryClientProvider>
			<NextUIProvider>
				<NextIntlClientProvider messages={messages} locale={locale}>
					<MediaProvider>{children}</MediaProvider>
				</NextIntlClientProvider>
			</NextUIProvider>
			<ReactQueryDevtools />
		</AppQueryClientProvider>
	)
}
