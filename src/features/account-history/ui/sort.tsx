import { sortItems } from '../model/data'
import { useAccountHistoryStore } from '../model/store'
import { FC } from 'react'
import { useShallow } from 'zustand/react/shallow'

import IconDescending from '@/shared/assets/icons/icon-descending.svg'
import Select from '@/shared/ui/select/select'
import { SelectDrawer } from '@/shared/ui/select/select-drawer'

import cls from './account-history.module.sass'

interface AccountHistorySortProps {
	className?: string
	isMobile?: boolean
}

export const AccountHistorySort: FC<AccountHistorySortProps> = ({ className, isMobile }) => {
	const [sort, setSort] = useAccountHistoryStore(useShallow(state => [state.sort, state.setSort]))

	const getValue = (value: string) => {
		return sortItems.find(item => item.value === value) || sortItems[0]
	}

	if (isMobile)
		return (
			<SelectDrawer
				triggerTheme='transparent'
				type='type-2'
				items={sortItems}
				value={getValue(sort)}
				onChangeValue={v => setSort(getValue(v).value)}
				startContent={<IconDescending className={cls.select_icon} />}
				className={className}
			/>
		)

	return (
		<div className={className}>
			<Select
				startContent={<IconDescending className={cls.select_icon} />}
				items={sortItems}
				value={getValue(sort)}
				onChangeValue={v => setSort(getValue(v).value)}
				classNames={{ base: className }}
			/>
		</div>
	)
}
