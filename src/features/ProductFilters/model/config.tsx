import { FilterFloat } from '../ui/FilterFloat'
import { FilterPhase } from '../ui/FilterPhase'
import { FilterPrice } from '../ui/FilterPrice'
import { FilterQuality } from '../ui/FilterQuality'
import { FilterRarity } from '../ui/FilterRarity'
import { FilterType } from '../ui/FilterType'

import { IFilterConfig } from '@/entities/Filters/model/types'

export const filtersConfig: IFilterConfig[] = [
	{
		key: 'price',
		titleKey: 'filters.price.title',
		component: <FilterPrice />
	},
	{
		key: 'quality',
		titleKey: 'filters.quality.title',
		component: <FilterQuality />
	},
	{
		key: 'rarity',
		titleKey: 'filters.rarity.title',
		component: <FilterRarity />
	},
	{
		key: 'float',
		titleKey: 'filters.float.title',
		component: <FilterFloat />
	},
	{
		key: 'phase',
		titleKey: 'filters.phase.title',
		component: <FilterPhase />
	},
	{
		key: 'type',
		titleKey: 'filters.type.title',
		component: <FilterType />,
		isOverflow: true
	}
]
