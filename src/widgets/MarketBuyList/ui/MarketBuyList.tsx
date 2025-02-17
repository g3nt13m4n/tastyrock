import clsx from 'clsx'
import { FC } from 'react'

import { ProductDto } from '@/shared/types/product'
import { ItemCard } from '@/shared/ui/item-card/item-card'

import cls from './MarketBuyList.module.sass'
import { MarketBuyListLoading } from './MarketBuyListLoading'

interface MarketBuyListProps {
	className?: string
	products: ProductDto[]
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
