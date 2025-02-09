import { axiosInstance } from '@/shared/api/axios-instance'
import { ProductDto } from '@/shared/types/product'
import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'

export const productsApi = {
	baseKey: 'products',

	getProductsInfiniteQueryOptions: (
		filters = '',
		sort = ''
	) => {
		const limit = 50;
		return infiniteQueryOptions({
			queryKey: [productsApi.baseKey, filters, sort],
			queryFn: meta => axiosInstance.get<ProductDto[]>(
				`/market_buy?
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
      return lastPage.data.length < limit ? undefined : allPages.length + 1;
    },
			select: result => result.pages.flatMap(page => page.data)
		})
	},
	getProductsQueryOptionsOnServer: () => {
		return {
			queryKey: [productsApi.baseKey],
			queryFn: () => axiosInstance.get<ProductDto[]>('/market_buy?_page=1&_limit=40').then(res => res.data)
		}
	}
}
