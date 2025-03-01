import { sortItems } from '../model/data'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useSortStore } from '@/entities/sort/model/store'

import Select from '@/shared/ui/select/select'

import cls from './product-sort.module.sass'

interface ProductSortProps {
	className?: string
	id: string
}

export const ProductSort: FC<ProductSortProps> = ({ className, id }) => {
	const { sort, setSort } = useSortStore(id)(state => state)

	const getSort = (value: string) => {
		return sortItems.find(item => item.value === value) || sortItems[0]
	}

	const t = useTranslations()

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
