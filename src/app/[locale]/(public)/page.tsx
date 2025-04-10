import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query'

import { productsApi } from '@/entities/product/model/api'

import PageMarketBuy from '@/page-wrappers/market-buy/ui/market-buy'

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
