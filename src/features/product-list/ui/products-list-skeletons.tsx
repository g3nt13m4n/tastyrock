import clsx from 'clsx'

import { ItemCardSkeleton } from '@/shared/ui/ItemCard/ItemCardSkeleton'

import cls from './products-list.module.sass'

export const ProductsListSkeletons = () => {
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
