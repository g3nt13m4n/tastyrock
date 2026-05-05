import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { productsApi } from '@/entities/product/model/api'

import { useCartStore } from './store'

export const useCart = () => {
	const cart = useCartStore(useShallow(state => state.cart))
	const ids = Array.from(cart)

	const queryClient = useQueryClient()

	useEffect(() => {
		if (ids.length === 0) {
			queryClient.setQueryData([productsApi.baseKey, 'cart'], undefined)
			queryClient.removeQueries({ queryKey: [productsApi.baseKey, 'cart'] })
		}
	}, [ids.length, queryClient])

	return useQuery({
		queryKey: [productsApi.baseKey, 'cart', ids],
		queryFn: meta => productsApi.getProducts({ params: ids.map(id => 'id=' + id).join('&'), meta }),
		enabled: !!ids.length,
		placeholderData: previousData => (ids.length ? previousData : undefined)
	})
}
