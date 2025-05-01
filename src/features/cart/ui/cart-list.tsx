import { FC } from 'react'

import { MarketCard } from '@/entities/product/ui/market-card'

import { ProductDto } from '@/shared/types/product'

import cls from './cart.module.sass'

interface CartListProps {
	className?: string
	data?: ProductDto[]
}

export const CartList: FC<CartListProps> = ({ className, data }) => {
	return (
		<div className={cls.list}>
			{data?.map(item => (
				<MarketCard
					key={item.id}
					data={item}
				/>
			))}
		</div>
	)
}
