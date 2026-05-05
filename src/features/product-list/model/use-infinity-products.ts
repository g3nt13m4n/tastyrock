'use client'

import { QueryClient, useInfiniteQuery } from '@tanstack/react-query'
import { useShallow } from 'zustand/react/shallow'

import { useFilterStore } from '@/entities/filters/model/store'
import { getProductsParams } from '@/entities/product/lib/get-products-params'
import { productsApi } from '@/entities/product/model/api'
import { useSortStore } from '@/entities/sort/model/store'

import { resetInfiniteQueryPages } from '@/shared/lib/reset-infinite-query-pages'

interface IUseInfinityProducts {
	sortId?: string
	filtersId?: string
	keys?: string[]
	disableFilters?: boolean
}

export const useInfinityProducts = ({
	sortId = '',
	filtersId = '',
	keys = [],
	disableFilters
}: IUseInfinityProducts) => {
	const filters = useFilterStore(filtersId)(useShallow(state => state))
	const sort = useSortStore(sortId)(state => state.sort)
	const params = getProductsParams(filters, sort)

	const query = useInfiniteQuery(productsApi.getProductsInfiniteQueryOptions({ params, keys }))

	const resetInfinityProducts = (queryClient: QueryClient) =>
		resetInfiniteQueryPages(queryClient, [productsApi.baseKey, params, ''])

	return { ...query, resetInfinityProducts }
}
