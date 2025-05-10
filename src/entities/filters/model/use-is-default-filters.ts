import { isEqual } from 'lodash'

import { selectFilters } from './selectors'
import { initialState, useFilterStore } from './store'

export const useIsDefaultFilters = (id: string = '') => {
	const filters = useFilterStore(id)(state => selectFilters(state))
	return isEqual(filters, initialState)
}
