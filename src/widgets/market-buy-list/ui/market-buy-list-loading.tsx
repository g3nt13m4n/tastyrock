import clsx from 'clsx'

import { ItemCardSkeleton } from '@/shared/ui/product-card/product-card-skeleton'

import cls from './market-buy-list.module.sass'

export const MarketBuyListLoading = () => {
	return (
		<div className={clsx(cls.grid)}>
			{Array(50)
				.fill('')
				.map((_, index) => (
					<ItemCardSkeleton key={index} />
				))}
		</div>
	)
}
