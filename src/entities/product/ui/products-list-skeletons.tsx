import { FC } from 'react'

import { ItemCardSkeleton } from '@/shared/ui/item-card/item-card-skeleton'

interface ProductsListSkeletonsProps {
	className?: string
	count?: number
}

export const ProductsListSkeletons: FC<ProductsListSkeletonsProps> = ({ className, count = 50 }) => {
	return (
		<div className={className}>
			{Array(count)
				.fill('')
				.map((_, index) => (
					<ItemCardSkeleton key={index} />
				))}
		</div>
	)
}
