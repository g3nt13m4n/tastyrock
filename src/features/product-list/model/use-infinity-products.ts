import { getProductsParams } from '../lib/get-products-params'
import { useInfiniteQuery } from '@tanstack/react-query'

import { useFilterStore } from '@/entities/Filters/model/store'

import { ProductDto } from '@/shared/types/product'
import { PaginatedResponse } from '@/shared/types/react-query'

import { productsApi } from './api'

export const useInfinityProducts = () => {
	const filters = useFilterStore(state => state)

	const filterParams = getProductsParams(filters)

	return useInfiniteQuery({
		queryKey: [productsApi.baseKey, filterParams],
		queryFn: ({ pageParam = 1, signal }) =>
			productsApi.getProducts<PaginatedResponse<ProductDto[]>>({
				filters: filterParams,
				pageParam: pageParam,
				signal
			}),
		initialPageParam: 1,
		getNextPageParam: result => result.next ?? undefined,
		select: result => result.pages.flatMap(page => page.data)
	})
}
