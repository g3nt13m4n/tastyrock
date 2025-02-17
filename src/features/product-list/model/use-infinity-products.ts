import { getProductsParams } from '../lib/get-products-params'
import { QueryClient, useInfiniteQuery } from '@tanstack/react-query'

import { useFilterStore } from '@/entities/Filters/model/store'
import { productsApi } from '@/entities/Product/model/api'

import { resetInfiniteQueryPages } from '@/shared/lib/reset-infinite-query-pages'

export const useInfinityProducts = () => {
	const filters = useFilterStore(state => state)
	const filterParams = getProductsParams(filters)

	const query = useInfiniteQuery(productsApi.getProductsInfiniteQueryOptions({ filters: filterParams }))

	const resetInfinityProducts = (queryClient: QueryClient) =>
		resetInfiniteQueryPages(queryClient, [productsApi.baseKey, filterParams, ''])

	return { ...query, resetInfinityProducts }
}
