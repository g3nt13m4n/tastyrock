import { currenciesList } from '@/entities/currency/model/items'

import { ICurrencyItem } from './types'

export const currencies = Object.values(currenciesList).map(
	({ label, value, symbol }) => ({ value, label: `${symbol} ${label}` }) as ICurrencyItem
)
