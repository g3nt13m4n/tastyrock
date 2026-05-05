import { typeItems } from '../model/data'
import { useAccountHistoryStore } from '../model/store'
import { FC } from 'react'
import { useShallow } from 'zustand/react/shallow'

import IconDescending from '@/shared/assets/icons/icon-descending.svg'
import Select from '@/shared/ui/select/select'
import { SelectDrawer } from '@/shared/ui/select/select-drawer'

import cls from './account-history.module.sass'

interface AccountHistoryFilterTypeProps {
	className?: string
	isMobile?: boolean
}

export const AccountHistoryFilterType: FC<AccountHistoryFilterTypeProps> = ({ className, isMobile }) => {
	const [type, setType] = useAccountHistoryStore(useShallow(state => [state.type, state.setType]))

	const getValue = (value: string) => {
		return typeItems.find(item => item.value === value) || typeItems[0]
	}

	if (isMobile)
		return (
			<SelectDrawer
				triggerTheme='transparent'
				type='type-2'
				items={typeItems}
				value={getValue(type)}
				onChangeValue={v => setType(getValue(v).value)}
				startContent={<IconDescending className={cls.select_icon} />}
				className={className}
			/>
		)

	return (
		<div className={className}>
			<Select
				startContent={<IconDescending className={cls.select_icon} />}
				items={typeItems}
				value={getValue(type)}
				onChangeValue={v => setType(getValue(v).value)}
				classNames={{ base: className }}
			/>
		</div>
	)
}
