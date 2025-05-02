import { FC, SVGProps } from 'react'

import { ISelectItem } from '@/shared/ui/select/types'

export type SellFilterType = 'all' | 'on_sale' | 'no_on_sale' | 'sellable' | 'unsellable'

export type SellModeType = 'default' | 'instant'

export interface IState {
	sell: Set<number>
	filter: SellFilterType
	mode: SellModeType
}

export interface IActions {
	addToSell: (id: number) => void
	removeFromSell: (id: number) => void
	clearSell: () => void
	isInSell: (id: number) => boolean
	setFilter: (filter: SellFilterType) => void
	setMode: (mode: SellModeType) => void
}

export interface IFilterItem extends ISelectItem {
	value: SellFilterType
}

export interface SellModeProps {
	value: SellModeType
	label: string
	icon?: FC<SVGProps<SVGSVGElement>>
}
