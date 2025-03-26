import { sortItems } from '../model/data'
import clsx from 'clsx'
import { FC } from 'react'

import { useSortStore } from '@/entities/sort/model/store'

import Select from '@/shared/ui/select/select'
import { SelectDrawer } from '@/shared/ui/select/select-drawer'

import cls from './product-sort.module.sass'

interface ProductSortProps {
	className?: string
	id: string
	isMobile?: boolean
}

export const ProductSort: FC<ProductSortProps> = ({ className, id, isMobile }) => {
	const { sort, setSort } = useSortStore(id)(state => state)

	const getSort = (value: string) => {
		return sortItems.find(item => item.value === value) || sortItems[0]
	}

	if (isMobile)
		return (
			<SelectDrawer
				triggerTheme='transparent'
				type='type-2'
				items={sortItems}
				value={getSort(sort)}
				onChangeValue={v => setSort(getSort(v).value)}
				className={className}
			/>
		)

	return (
		<div className={clsx(cls.base, className)}>
			<Select
				items={sortItems}
				value={getSort(sort)}
				onChangeValue={v => setSort(getSort(v).value)}
			/>
		</div>
	)
}
