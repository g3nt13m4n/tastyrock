'use client'

import { getProductsParams } from '../../../entities/product/lib/get-products-params'
import { QueryClient, useInfiniteQuery } from '@tanstack/react-query'

import { useFilterStore } from '@/entities/filters/model/store'
import { productsApi } from '@/entities/product/model/api'
import { useSortStore } from '@/entities/sort/model/store'

import { resetInfiniteQueryPages } from '@/shared/lib/reset-infinite-query-pages'

interface IUseInfinityProducts {
	sortId: string
}

export const useInfinityProducts = ({ sortId = '' }: IUseInfinityProducts) => {
	const filters = useFilterStore(state => state)
	const sort = useSortStore(sortId)(state => state.sort)
	const params = getProductsParams(filters, sort)

	const query = useInfiniteQuery(productsApi.getProductsInfiniteQueryOptions({ filters: params }))

	const resetInfinityProducts = (queryClient: QueryClient) =>
		resetInfiniteQueryPages(queryClient, [productsApi.baseKey, params, ''])

	return { ...query, resetInfinityProducts }
}
