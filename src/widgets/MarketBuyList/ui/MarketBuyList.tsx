import clsx from 'clsx'
import { FC } from 'react'

import { IProductItem } from '@/shared/types/product'
import { ItemCard } from '@/shared/ui/ItemCard/ItemCard'

import cls from './MarketBuyList.module.sass'
import { MarketBuyListLoading } from './MarketBuyListLoading'

interface MarketBuyListProps {
	className?: string
	products: IProductItem[]
	isFetching?: boolean
}

export const MarketBuyList: FC<MarketBuyListProps> = ({ className, products, isFetching }) => {
	if (isFetching) return <MarketBuyListLoading />

	return (
		<div className={clsx(cls.grid, 'scrollbar-1', className)}>
			{products.map(item => (
				<ItemCard
					key={item.id}
					data={item}
				/>
			))}
		</div>
	)
}
