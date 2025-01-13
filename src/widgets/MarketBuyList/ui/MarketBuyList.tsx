import clsx from 'clsx'
import { FC } from 'react'

import { IProductItem } from '@/shared/types/product'
import { ItemCard } from '@/shared/ui/ItemCard/ItemCard'

import cls from './MarketBuyList.module.sass'

interface MarketBuyListProps {
	className?: string
	products: IProductItem[]
}

export const MarketBuyList: FC<MarketBuyListProps> = ({ className, products }) => {
	return (
		<div className={clsx(cls.grid, className)}>
			{products.map(item => (
				<ItemCard
					key={item.id}
					data={item}
				/>
			))}
		</div>
	)
}
