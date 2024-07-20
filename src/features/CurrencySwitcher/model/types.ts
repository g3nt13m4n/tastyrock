import { Currency } from '@/shared/const/currencies'
import { HeaderSelectItem } from '@/shared/ui/HeaderSelect/HeaderSelect'

export interface ICurrencyItem extends HeaderSelectItem {
	value: Currency
	label: string
}
