import { axiosInstance } from '@/shared/api/axios-instance'

export const productsApi = {
	baseKey: 'products',
	getProducts: async <T>({
		pageParam = 1,
		filters,
		sort,
		signal
	}: {
		pageParam?: number
		filters?: string
		sort?: string
		signal?: AbortSignal
	}): Promise<T> => {
		const { data } = await axiosInstance.get<T>('/market_buy', {
			params: {
				page: pageParam,
				filters,
				sort
			},
			signal: signal
		})

		return data
	}
}
