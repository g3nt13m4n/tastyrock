import { FilterCollection } from '../ui/FilterCollection'
import { FilterFloat } from '../ui/FilterFloat'
import { FilterOther } from '../ui/FilterOther'
import { FilterPhase } from '../ui/FilterPhase'
import { FilterPrice } from '../ui/FilterPrice'
import { FilterQuality } from '../ui/FilterQuality'
import { FilterRarity } from '../ui/FilterRarity'
import { FilterSpeed } from '../ui/FilterSpeed'
import { FilterType } from '../ui/FilterType'

import { IFilterConfig } from '@/entities/filters/model/types'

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
		key: 'phase',
		titleKey: 'filters.phase.title',
		component: <FilterPhase />
	},
	{
		key: 'type',
		titleKey: 'filters.type.title',
		component: <FilterType />,
		isOverflow: true
	},
	{
		key: 'float',
		titleKey: 'filters.float.title',
		component: <FilterFloat />
	},
	{
		key: 'other',
		titleKey: 'filters.other.title',
		component: <FilterOther />
	},
	{
		key: 'delivery_speed',
		titleKey: 'filters.delivery_speed.title',
		component: <FilterSpeed />
	},
	{
		key: 'collection',
		titleKey: 'filters.collection.title',
		component: <FilterCollection />,
		isOverflow: true
	}
]
