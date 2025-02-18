import { FilterCollection } from '../ui/filter-collection'
import { FilterFloat } from '../ui/filter-float'
import { FilterOther } from '../ui/filter-other'
import { FilterPhase } from '../ui/filter-phase'
import { FilterPrice } from '../ui/filter-price'
import { FilterQuality } from '../ui/filter-quality'
import { FilterRarity } from '../ui/filter-rarity'
import { FilterSpeed } from '../ui/filter-speed'
import { FilterType } from '../ui/filter-type'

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
