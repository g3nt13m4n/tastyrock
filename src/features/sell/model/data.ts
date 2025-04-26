import IconHandCoins from '@/shared/assets/icons/icon-hand-coins.svg'
import IconRocket from '@/shared/assets/icons/icon-rocket.svg'

import { IFilterItem, SellModeProps } from './types'

export const filterItems: IFilterItem[] = [
	{
		value: 'all',
		label: 'filters.sell.all'
	},
	{
		value: 'on_sale',
		label: 'filters.sell.on_sale'
	},
	{
		value: 'no_on_sale',
		label: 'filters.sell.not_on_sale'
	},
	{
		value: 'sellable',
		label: 'filters.sell.sellable'
	},
	{
		value: 'unsellable',
		label: 'filters.sell.unsellable'
	}
]

export const sellMode: SellModeProps[] = [
	{
		value: 'default',
		label: 'filters.sell.mode_default',
		icon: IconHandCoins
	},
	{
		value: 'instant',
		label: 'filters.sell.mode_instant',
		icon: IconRocket
	}
]
