import { statusItems } from '../model/data'
import { useAccountHistoryStore } from '../model/store'
import { Status } from '../model/types'
import { FC } from 'react'
import { useShallow } from 'zustand/react/shallow'

import IconDescending from '@/shared/assets/icons/icon-descending.svg'
import Select from '@/shared/ui/select/select'
import { SelectDrawer } from '@/shared/ui/select/select-drawer'

import cls from './account-history.module.sass'

interface AccountHistoryFilterStatusProps {
	className?: string
	isMobile?: boolean
}

export const AccountHistoryFilterStatus: FC<AccountHistoryFilterStatusProps> = ({ className, isMobile }) => {
	const [status, setStatus] = useAccountHistoryStore(useShallow(state => [state.status, state.setStatus]))

	const getValue = (value: string) => {
		return statusItems.find(item => item.value === value) || statusItems[0]
	}

	if (isMobile)
		return (
			<SelectDrawer
				triggerTheme='transparent'
				type='type-2'
				items={statusItems}
				value={getValue(status)}
				onChangeValue={v => setStatus(getValue(v).value as Status)}
				startContent={<IconDescending className={cls.select_icon} />}
				className={className}
			/>
		)

	return (
		<div className={className}>
			<Select
				startContent={<IconDescending className={cls.select_icon} />}
				items={statusItems}
				value={getValue(status)}
				onChangeValue={v => setStatus(getValue(v).value as Status)}
				classNames={{ base: className }}
			/>
		</div>
	)
}
