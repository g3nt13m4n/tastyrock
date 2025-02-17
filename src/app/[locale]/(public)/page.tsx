import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query'
import { getTranslations } from 'next-intl/server'

import { productsApi } from '@/entities/Product/model/api'

import { IMetadata } from '@/shared/types/metadata'

import PageMarketBuy from '@/page-wrappers/market-buy/ui/market-buy'

export async function generateMetadata({ params: { locale } }: IMetadata) {
	const t = await getTranslations({ locale, namespace: 'Store' })

	return {
		title: {
			default: t('metadata.title')
		},
		description: t('metadata.description')
	}
}

export const revalidate = 60

export default async function Page() {
	const queryClient = new QueryClient()

	await queryClient.prefetchQuery({
		...productsApi.getProductsQueryOptionsOnServer()
	})

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<PageMarketBuy />
		</HydrationBoundary>
	)
}
