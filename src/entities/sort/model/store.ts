import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

import { IStore } from './types'

const createSortStore = (id: string) =>
	create<IStore>()(
		devtools(
			set => ({
				sort: '',
				setSort: sort => set({ sort }, undefined, 'SET_SORT')
			}),
			{ name: 'sort-' + id }
		)
	)

const sortStores = new Map<string, ReturnType<typeof createSortStore>>()

export const useSortStore = (id: string) => {
	if (!sortStores.has(id)) {
		sortStores.set(id, createSortStore(id))
	}

	return sortStores.get(id) as ReturnType<typeof createSortStore>
}
