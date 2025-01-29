import { QualityType } from '@/shared/types/product'
import { FilterFloat } from '../ui/FilterFloat'
import { FilterPrice } from '../ui/FilterPrice'

import { IFilterConfig, IRarityConfig } from './types'
import { FilterQuality } from '../ui/FilterQuality'
import { FilterRarity } from '../ui/FilterRarity'
import { FilterPhase } from '../ui/FilterPhase'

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
	}
]

export const qualityConfig: QualityType[] = ['fn', 'mw', 'ft', 'ww', 'bs']
export const rarityConfig: IRarityConfig[] = [
	{
		key: 'common',
		value: 'Consumer Grade'
	},
	{
		key: 'uncommon',
		value: 'Industrial Grade'
	},
	{
		key: 'rare',
		value: 'Mil-Spec Grade'
	},
	{
		key: 'mythical',
		value: 'Restricted'
	},
	{
		key: 'legendary',
		value: 'Classified'
	},
	{
		key: 'ancient',
		value: 'Covert'
	}
]

export const phaseConfig: string[] = ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Emerald', 'Sapphire', 'Ruby', 'Back Pearl']
