import { NextUIProvider } from '@nextui-org/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { AbstractIntlMessages, NextIntlClientProvider } from 'next-intl'
import React from 'react'
import { HydrationProvider } from 'react-hydration-provider'

import { queryClient } from '@/shared/config/api/queryClient'

import { MediaProvider } from './MediaProvider'

interface Props {
	children: React.ReactNode
	messages: AbstractIntlMessages
}

export const Providers = ({ children, messages }: Props) => {
	return (
		<HydrationProvider>
			<QueryClientProvider client={queryClient}>
				<NextUIProvider>
					<NextIntlClientProvider messages={messages}>
						<MediaProvider>{children}</MediaProvider>
					</NextIntlClientProvider>
				</NextUIProvider>
			</QueryClientProvider>
		</HydrationProvider>
	)
}
