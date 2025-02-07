import { getProductsParams } from '../lib/get-products-params'
import { useInfiniteQuery } from '@tanstack/react-query'

import { useFilterStore } from '@/entities/Filters/model/store'

import { productsApi } from './api'

export const useInfinityProducts = () => {
	const filters = useFilterStore(state => state)

	const filterParams = getProductsParams(filters)

	return useInfiniteQuery({
		queryKey: [productsApi.baseKey, filterParams],
		queryFn: meta => productsApi.getProducts({ filters: filterParams, pageParam: meta.pageParam, signal: meta.signal }),
		initialPageParam: 1,
		getNextPageParam: lastPage => lastPage.nextPage ?? undefined
	})
}
