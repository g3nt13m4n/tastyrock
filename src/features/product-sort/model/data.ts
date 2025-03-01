import IconAscending from '@/shared/assets/icons/icon-ascending.svg'
import IconDescending from '@/shared/assets/icons/icon-descending.svg'
import IconFire from '@/shared/assets/icons/icon-fire.svg'

import { ISortItem } from './types'

export const sortItems: ISortItem[] = [
	{
		value: '',
		label: 'sort.newest',
		icon: IconFire
	},
	{
		value: 'price:asc',
		label: 'sort.price_asc',
		icon: IconAscending
	},
	{
		value: 'price:desc',
		label: 'sort.price_desc',
		icon: IconDescending
	},
	{
		value: 'float:asc',
		label: 'sort.float_asc',
		icon: IconAscending
	},
	{
		value: 'float:desc',
		label: 'sort.float_desc',
		icon: IconDescending
	}
]
