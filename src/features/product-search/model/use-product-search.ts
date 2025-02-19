import { useQuery } from '@tanstack/react-query'

import { productsApi } from '@/entities/product/model/api'

export const useProductsSearch = ({ enabled, searchValue }: { enabled?: boolean; searchValue?: string }) => {
	return useQuery(productsApi.getProductsQueryOptions({ keys: ['search'], enabled, filters: '$q=' + searchValue }))
}
