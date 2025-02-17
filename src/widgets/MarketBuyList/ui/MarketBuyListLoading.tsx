import clsx from 'clsx'

import { ItemCardSkeleton } from '@/shared/ui/item-card/item-card-skeleton'

import cls from './MarketBuyList.module.sass'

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
