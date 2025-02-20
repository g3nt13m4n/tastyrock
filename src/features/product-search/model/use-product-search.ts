import { useQuery } from '@tanstack/react-query'
import { useDebounce } from 'ahooks'

import { productsApi } from '@/entities/product/model/api'

export const useProductsSearch = ({ searchValue }: { searchValue?: string }) => {
	const value = useDebounce(searchValue, { wait: 300 })

	return useQuery(
		productsApi.getProductsQueryOptions({
			keys: ['search'],
			enabled: !!value,
			filters: '&asset.names.full_like=' + value
		})
	)
}
