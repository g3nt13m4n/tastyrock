import { Currency } from '@/shared/const/currencies'

export interface ICurrency {
	value: Currency
	label: string
	symbol: string
}

export type ICurrenciesList = Record<Currency, ICurrency>

export interface IState {
	currency: Currency
}

export interface IActions {
	setCurrency: (currency: Currency) => void
}
