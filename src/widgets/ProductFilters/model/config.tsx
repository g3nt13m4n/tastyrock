import { FilterFloat } from '../ui/FilterFloat'
import { FilterPrice } from '../ui/FilterPrice'
import { FilterQuality } from '../ui/FilterQuality'

import { IFilterConfig, IFilterQuality } from './types'

export const filtersConfig: IFilterConfig[] = [
	{
		key: 'price',
		titleKey: 'filters.price.title',
		component: <FilterPrice />
	},
	{
		key: 'quality',
		titleKey: 'filters.quality.title',
		component: <></>
	},
	{
		key: 'float',
		titleKey: 'filters.float.title',
		component: <FilterFloat />
	}
]

// export const qualityConfig: IFilterQuality =
