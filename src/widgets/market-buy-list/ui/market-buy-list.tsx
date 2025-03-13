import clsx from 'clsx'
import { FC } from 'react'

import { ProductCard } from '@/entities/product/ui/product-card'

import { ProductDto } from '@/shared/types/product'
import { ItemCard } from '@/shared/ui/item-card/item-card'

import { MarketBuyListLoading } from './market-buy-list-loading'
import cls from './market-buy-list.module.sass'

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
				<ProductCard
					key={item.id}
					data={item}
				/>
			))}
		</div>
	)
}
