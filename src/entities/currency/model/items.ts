import { Currency } from '@/shared/const/currencies'

import { ICurrenciesList } from './types'

export const currenciesList: ICurrenciesList = {
	[Currency.RUB]: {
		label: Currency.RUB,
		value: Currency.RUB,
		symbol: '₽'
	},
	[Currency.USD]: {
		label: Currency.USD,
		value: Currency.USD,
		symbol: '$'
	},
	[Currency.EUR]: {
		label: Currency.EUR,
		value: Currency.EUR,
		symbol: '€'
	}
}
