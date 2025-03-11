import { Currency } from '@/shared/const/currencies'
import { HeaderSelectItem } from '@/shared/ui/header-select/header-select'

export interface ICurrencyItem extends HeaderSelectItem {
	value: Currency
	label: string
	symbol: string
}
