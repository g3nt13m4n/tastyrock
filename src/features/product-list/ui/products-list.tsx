import { useInfinityProducts } from '../model/use-infinity-products'
import clsx from 'clsx'
import { FC } from 'react'

import { ItemCard } from '@/shared/ui/ItemCard/ItemCard'

import { ProductsListSkeletons } from './products-list-skeletons'
import cls from './products-list.module.sass'

interface ProductsListProps {
	className?: string
}

export const ProductsList: FC<ProductsListProps> = ({ className }) => {
	const { data, isFetching } = useInfinityProducts()

	if (isFetching) return <ProductsListSkeletons />

	if (!data) return <h1>There are no products</h1>

	return (
		<div className={clsx(cls.grid, 'scrollbar-1', className)}>
			{data.map(item => (
				<ItemCard
					key={item.id}
					data={item}
				/>
			))}
		</div>
	)
}
