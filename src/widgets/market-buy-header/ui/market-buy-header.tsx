'use client'

import { useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { FC, memo, useCallback } from 'react'

import { CartPopover } from '@/features/cart/ui/cart-popover'
import { FavoritesTrigger } from '@/features/favorites-list/ui/favorites-trigger'
import { ProductFiltersDrawer } from '@/features/product-filters/ui/product-filters-drawer'
import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'
import { SearchInput } from '@/features/product-search/ui/product-search'
import { ProductSort } from '@/features/product-sort/ui/product-sort'

import { RefreshButton } from '@/entities/refresh-button/ui/refresh-button'

import { Media } from '@/shared/ui/media/media'
import { ToolbarDesktop } from '@/shared/ui/toolbar/toolbar-desktop'
import { ToolbarMobile, ToolbarMobileDivider } from '@/shared/ui/toolbar/toolbar-mobile'

import cls from './market-buy-header.module.sass'

interface MarketBuyHeaderProps {
	className?: string
	sortId?: string
}

export const MarketBuyHeader: FC<MarketBuyHeaderProps> = memo(({ className, sortId = '' }) => {
	const queryClient = useQueryClient()
	const { resetInfinityProducts, refetch } = useInfinityProducts({ sortId: sortId })

	const handleRefetch = useCallback(async () => {
		resetInfinityProducts(queryClient)
		refetch()
	}, [refetch])

	return (
		<>
			<Media greaterThanOrEqual='lg'>
				<ToolbarDesktop className={clsx('flex items-center justify-between gap-4')}>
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
				</ToolbarDesktop>
			</Media>
			<Media lessThan='lg'>
				<ToolbarMobile className='flex items-center gap-2'>
					<RefreshButton
						className='shrink-0'
						onClick={handleRefetch}
					/>
					<ToolbarMobileDivider />
					<FavoritesTrigger className='w-6 h-6' />
					<ToolbarMobileDivider />
					<ProductSort
						id={sortId}
						isMobile
						className='grow'
					/>
					<ToolbarMobileDivider />
					<ProductFiltersDrawer />
				</ToolbarMobile>
			</Media>
		</>
	)
})

MarketBuyHeader.displayName = 'MarketBuyHeader'
