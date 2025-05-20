import { ISelectItem } from '@/shared/ui/select/types'

type Type = '' | 'trade' | 'withdraw' | 'purchase' | 'sale'
export type Status = '' | 'accepted' | 'canceled' | 'waiting' | 'refunded' | 'on_sale' | 'sold' | 'remove_from_sale'

export interface IState {
	type: Type
	status: Status
	sort: string
}

export interface IActions {
	setType: (type: Type) => void
	setStatus: (status: Status) => void
	setSort: (sort: string) => void
}

export interface IFilterType extends ISelectItem {
	value: Type
}
export interface IFilterStatus extends ISelectItem {}
export interface ISort extends ISelectItem {}
