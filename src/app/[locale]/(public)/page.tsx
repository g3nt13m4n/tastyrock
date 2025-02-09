import { getTranslations } from 'next-intl/server'

import { IMetadata } from '@/shared/types/metadata'

import PageMarketBuy from '@/page-wrappers/market-buy/ui/market-buy'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { productsApi } from '@/features/product-list/model/api'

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

	return <HydrationBoundary state={dehydrate(queryClient)}><PageMarketBuy /></HydrationBoundary>
}
