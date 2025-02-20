import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'

import { axiosInstance } from '@/shared/api/axios-instance'
import { ProductDto } from '@/shared/types/product'

type ProductsQueryOptionsType = {
	filters?: string
	sort?: string
	limit?: number
	enabled?: boolean
	keys?: string[]
	staleTime?: number
}

export const productsApi = {
	baseKey: 'products',
	baseLimit: 40,
	endpoint: '/market_buy',

	getProductsInfiniteQueryOptions: (args?: ProductsQueryOptionsType) => {
		const { filters = '', sort = '', limit = productsApi.baseLimit } = args || {}
		return infiniteQueryOptions({
			queryKey: [productsApi.baseKey, filters, sort],
			queryFn: meta =>
				axiosInstance.get<ProductDto[]>(
					`${productsApi.endpoint}?
					_page=${meta.pageParam}
					&_limit=${limit}
					${filters ? '&' + filters : ''}
					${sort ? '&' + sort : ''}
				`,
					{
						signal: meta.signal
					}
				),
			initialPageParam: 1,
			getNextPageParam: (lastPage, allPages) => {
				return lastPage.data.length < limit ? undefined : allPages.length + 1
			},
			select: result => result.pages.flatMap(page => page.data)
		})
	},
	getProductsQueryOptions: (args?: ProductsQueryOptionsType) => {
		const { filters = '', sort = '', limit = productsApi.baseLimit, enabled, keys = [], staleTime } = args || {}
		return queryOptions({
			queryKey: [productsApi.baseKey, ...keys, filters, sort],
			queryFn: meta =>
				axiosInstance.get<ProductDto[]>(
					`${productsApi.endpoint}?
					&_limit=${limit}
					${filters ? '&' + filters : ''}
					${sort ? '&' + sort : ''}
				`,
					{
						signal: meta.signal
					}
				),
			staleTime,
			enabled
		})
	},
	getProductsQueryOptionsOnServer: () => {
		return {
			queryKey: [productsApi.baseKey],
			queryFn: () => axiosInstance.get<ProductDto[]>(`${productsApi.endpoint}?_page=1&_limit=40`).then(res => res.data)
		}
	}
}
