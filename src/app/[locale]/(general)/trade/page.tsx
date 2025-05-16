import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query'

import { productsApi } from '@/entities/product/model/api'

import PageTrade from '@/page-wrappers/trade/ui/trade'

export const revalidate = 60

export default async function Page() {
	const queryClient = new QueryClient()

	await queryClient.prefetchQuery({
		...productsApi.getProductsQueryOptionsOnServer()
	})

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<PageTrade />
		</HydrationBoundary>
	)
}
