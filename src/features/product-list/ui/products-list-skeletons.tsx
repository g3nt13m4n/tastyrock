import { FC } from 'react'

import { ItemCardSkeleton } from '@/shared/ui/ItemCard/ItemCardSkeleton'

interface ProductsListSkeletonsProps {
	className?: string
}

export const ProductsListSkeletons: FC<ProductsListSkeletonsProps> = ({ className }) => {
	return (
		<div className={className}>
			{Array(50)
				.fill('')
				.map((_, index) => (
					<ItemCardSkeleton key={index} />
				))}
		</div>
	)
}
