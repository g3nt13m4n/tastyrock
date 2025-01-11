import clsx from 'clsx'
import { useTranslations } from 'next-intl'

import { ItemCardSkeleton } from '@/shared/ui/ItemCard/ItemCardSkeleton'

import cls from './MarketBuyList.module.sass'

export const MarketBuyListLoading = () => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.grid)}>
			{Array(40).fill('').map((_, index) => (
				<ItemCardSkeleton key={index} />
			))}
		</div>
	)
}
