'use client'

import { useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { FC, memo, useCallback } from 'react'

import { CartPopover } from '@/features/cart/ui/cart-popover'
import { FavoritesTrigger } from '@/features/favorites-list/ui/favorites-trigger'
import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'
import { SearchInput } from '@/features/product-search/ui/product-search'
import { ProductSort } from '@/features/product-sort/ui/product-sort'

import { RefreshButton } from '@/entities/refresh-button/ui/refresh-button'

import { Media } from '@/shared/ui/media/media'

import cls from './market-buy-header.module.sass'

interface MarketBuyHeaderProps {
	className?: string
	sortId?: string
	onRefetch?: () => void
}

export const MarketBuyHeader: FC<MarketBuyHeaderProps> = memo(({ className, onRefetch, sortId = '' }) => {
	const queryClient = useQueryClient()
	const { resetInfinityProducts, refetch } = useInfinityProducts({ sortId: sortId })

	const handleRefetch = useCallback(async () => {
		resetInfinityProducts(queryClient)
		refetch()
	}, [refetch])

	return (
		<div className={clsx(cls.base, 'flex items-center justify-between gap-4', className)}>
			<div className='flex items-center gap-4'>
				<SearchInput classNames={{ input_base: cls.search }} />
				<RefreshButton
					className='shrink-0'
					onClick={handleRefetch}
				/>
				<ProductSort id={sortId} />
			</div>
			<div className='flex items-center gap-4'>
				<FavoritesTrigger className='w-6 h-6' />
				<Media greaterThanOrEqual='lg'>
					<CartPopover />
				</Media>
			</div>
		</div>
	)
})

MarketBuyHeader.displayName = 'MarketBuyHeader'
