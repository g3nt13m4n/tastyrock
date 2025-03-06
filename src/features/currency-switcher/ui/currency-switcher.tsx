'use client'

import { currencies } from '../model/items'
import { ICurrencyItem } from '../model/types'
import { FC } from 'react'

import { useCommonStore } from '@/entities/common/model/store'

import useStore from '@/shared/config/store/use-store'
import { Currency } from '@/shared/const/currencies'
import HeaderSelect from '@/shared/ui/header-select/header-select'
import { SelectDrawer } from '@/shared/ui/select/select-drawer'

interface CurrencySwitcherProps {
	className?: string
	isMobile?: boolean
}

const CurrencySwitcher: FC<CurrencySwitcherProps> = ({ className, isMobile }) => {
	const currency = useStore(useCommonStore, state => state.currency) || '...'
	const setCurrency = useCommonStore(state => state.setCurrency)

	const getCurrencyObject = (value: string): ICurrencyItem => {
		return currencies.find(item => item.value === value) || currencies[0]
	}

	const onChangeCurrency = (value: string) => {
		setCurrency(value as Currency)
	}

	if (isMobile)
		return (
			<SelectDrawer
				triggerTheme='secondary-2'
				type='type-2'
				value={getCurrencyObject(currency)}
				items={currencies}
				onChangeValue={onChangeCurrency}
			/>
		)

	return (
		<HeaderSelect
			value={getCurrencyObject(currency)}
			items={currencies}
			onChangeValue={onChangeCurrency}
			className={className}
		/>
	)
}

export default CurrencySwitcher
