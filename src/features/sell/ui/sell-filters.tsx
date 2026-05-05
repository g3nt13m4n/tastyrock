import { filterItems } from '../model/data'
import { useSellStore } from '../model/store'
import { SellFilterType } from '../model/types'
import { FC } from 'react'
import { useShallow } from 'zustand/react/shallow'

import Select from '@/shared/ui/select/select'
import { SelectDrawer } from '@/shared/ui/select/select-drawer'

interface SellFiltersProps {
	className?: string
	isMobile?: boolean
}

export const SellFilters: FC<SellFiltersProps> = ({ className, isMobile }) => {
	const [filter, setFilter] = useSellStore(useShallow(state => [state.filter, state.setFilter]))

	const getFilter = (value: string) => {
		return filterItems.find(item => item.value === value) || filterItems[0]
	}

	if (isMobile)
		return (
			<SelectDrawer
				triggerTheme='transparent'
				type='type-2'
				items={filterItems}
				value={getFilter(filter)}
				onChangeValue={v => setFilter(getFilter(v).value as SellFilterType)}
				className={className}
			/>
		)

	return (
		<div className={className}>
			<Select
				items={filterItems}
				value={getFilter(filter)}
				onChangeValue={v => setFilter(getFilter(v).value as SellFilterType)}
			/>
		</div>
	)
}
