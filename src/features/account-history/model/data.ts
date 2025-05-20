import { IFilterStatus, IFilterType, ISort } from './types'

export const typeItems: IFilterType[] = [
	{
		value: '',
		label: 'labels.type'
	},
	{
		value: 'purchase',
		label: 'labels.purchase'
	},
	{
		value: 'sale',
		label: 'labels.sale'
	},
	{
		value: 'trade',
		label: 'labels.trade'
	},
	{
		value: 'withdraw',
		label: 'labels.withdraw'
	}
]

export const statusItems: IFilterStatus[] = [
	{
		value: '',
		label: 'labels.status'
	},
	{
		value: 'accepted',
		label: 'labels.accepted'
	},
	{
		value: 'canceled',
		label: 'labels.canceled'
	},
	{
		value: 'waiting',
		label: 'labels.waiting'
	},
	{
		value: 'refunded',
		label: 'labels.refunded'
	},
	{
		value: 'on_sale',
		label: 'labels.on_sale'
	},
	{
		value: 'sold',
		label: 'labels.sold'
	},
	{
		value: 'remove_from_sale',
		label: 'labels.remove_from_sale'
	}
]

export const sortItems: ISort[] = [
	{
		value: 'by_date',
		label: 'sort.by_date'
	}
]
