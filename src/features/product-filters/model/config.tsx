import { FilterCollection } from '../ui/filter-collection'
import { FilterFloat } from '../ui/filter-float'
import { FilterOther } from '../ui/filter-other'
import { FilterPhase } from '../ui/filter-phase'
import { FilterPrice } from '../ui/filter-price'
import { FilterQuality } from '../ui/filter-quality'
import { FilterRarity } from '../ui/filter-rarity'
import { FilterSpeed } from '../ui/filter-speed'
import { FilterType } from '../ui/filter-type'

import { IFilterConfig } from './types'

export const getFiltersConfig = (id: string): IFilterConfig[] => [
	{
		key: 'price',
		titleKey: 'filters.price.title',
		component: <FilterPrice id={id} />
	},
	{
		key: 'quality',
		titleKey: 'filters.quality.title',
		component: <FilterQuality id={id} />
	},
	{
		key: 'rarity',
		titleKey: 'filters.rarity.title',
		component: <FilterRarity id={id} />
	},
	{
		key: 'phase',
		titleKey: 'filters.phase.title',
		component: <FilterPhase id={id} />
	},
	{
		key: 'type',
		titleKey: 'filters.type.title',
		component: <FilterType id={id} />,
		isOverflow: true
	},
	{
		key: 'float',
		titleKey: 'filters.float.title',
		component: <FilterFloat id={id} />
	},
	{
		key: 'other',
		titleKey: 'filters.other.title',
		component: <FilterOther id={id} />
	},
	{
		key: 'delivery_speed',
		titleKey: 'filters.delivery_speed.title',
		component: <FilterSpeed id={id} />
	},
	{
		key: 'collection',
		titleKey: 'filters.collection.title',
		component: <FilterCollection id={id} />,
		isOverflow: true
	}
]
