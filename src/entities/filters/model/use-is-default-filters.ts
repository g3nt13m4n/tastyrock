import { isEqual } from 'lodash'

import { selectFilters } from './selectors'
import { initialState, useFilterStore } from './store'

export const useIsDefaultFilters = () => {
	const filters = useFilterStore(state => selectFilters(state))
	return isEqual(filters, initialState)
}
