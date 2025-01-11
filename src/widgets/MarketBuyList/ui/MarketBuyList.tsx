import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { IProductItem } from '@/shared/types/product'
import { ItemCard } from '@/shared/ui/ItemCard/ItemCard'
import { ItemCardSkeleton } from '@/shared/ui/ItemCard/ItemCardSkeleton'

import cls from './MarketBuyList.module.sass'

interface MarketBuyListProps {
	className?: string
	products: IProductItem[]
}

export const MarketBuyList: FC<MarketBuyListProps> = ({ className, products }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.grid, className)}>
			<ItemCardSkeleton />
			{products.map(item => (
				<ItemCard
					key={item.id}
					data={item}
				/>
			))}
		</div>
	)
}
