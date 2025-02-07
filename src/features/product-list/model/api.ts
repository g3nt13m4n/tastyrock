import { axiosInstance } from '@/shared/api/axios-instance'

export const productsApi = {
	baseKey: 'products',
	getProducts: async ({
		pageParam = 1,
		filters,
		sort,
		signal
	}: {
		pageParam?: number
		filters?: string
		sort?: string
		signal?: AbortSignal
	}) => {
		const { data } = await axiosInstance.get('/market_buy', {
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
