import clsx from 'clsx'
import { FC } from 'react'

import { ProductDto } from '@/shared/types/product'
import { ItemCard } from '@/shared/ui/ItemCard/ItemCard'

import { ProductsListSkeletons } from './products-list-skeletons'
import cls from './products-list.module.sass'

interface ProductsListProps {
	className?: string
	data?: ProductDto[]
	isLoading: boolean
	error?: any
}

export const ProductsList: FC<ProductsListProps> = ({ className, data, isLoading, error }) => {
	if (isLoading) return <ProductsListSkeletons />

	if (!data) return <h1>There are no products</h1>

	return (
		<div className={clsx(cls.grid, 'scrollbar-1', className)}>
			{data.map(
				item =>
					item && (
						<ItemCard
							key={item.id}
							data={item}
						/>
					)
			)}
		</div>
	)
}
