import { isEqual } from 'lodash'
import { useShallow } from 'zustand/react/shallow'

import { selectFilters } from './selectors'
import { initialState, useFilterStore } from './store'

export const useIsDefaultFilters = (id: string = '') => {
	const filters = useFilterStore(id)(useShallow(state => selectFilters(state)))
	return isEqual(filters, initialState)
}
