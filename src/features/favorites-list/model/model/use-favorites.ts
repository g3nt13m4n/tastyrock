import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { productsApi } from '@/entities/product/model/api'

import { useFavoriteStore } from './store'

const KEY = 'favorites'
export const useFavorites = () => {
	const [favorites] = useFavoriteStore(useShallow(state => [state.favorites, state.active]))
	const ids = Array.from(favorites)

	const queryClient = useQueryClient()

	useEffect(() => {
		if (ids.length === 0) {
			queryClient.setQueryData([productsApi.baseKey, KEY], undefined)
			queryClient.removeQueries({ queryKey: [productsApi.baseKey, KEY] })
		}
	}, [ids.length, queryClient])

	return useInfiniteQuery({
		queryKey: [productsApi.baseKey, KEY, ids],
		queryFn: meta =>
			productsApi.getProducts({
				params:
					`_page=${meta.pageParam}
					&_limit=${productsApi.baseLimit}` +
					'&' +
					ids.map(id => 'id=' + id).join('&'),
				meta
			}),
		enabled: !!ids.length,
		initialPageParam: 1,
		placeholderData: previousData => (ids.length ? previousData : undefined),
		getNextPageParam: (lastPage, allPages) => {
			return lastPage.data.length < productsApi.baseLimit ? undefined : allPages.length + 1
		},
		select: result => result.pages.flatMap(page => page.data)
	})
}
