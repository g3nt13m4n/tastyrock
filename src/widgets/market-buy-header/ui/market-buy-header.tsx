'use client'

import { useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { FC, memo, useCallback } from 'react'

import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'
import { SearchInput } from '@/features/product-search/ui/product-search'

import { RefreshButton } from '@/entities/refresh-button/ui/refresh-button'

import cls from './market-buy-header.module.sass'

interface MarketBuyHeaderProps {
	className?: string
	onRefetch?: () => void
}

export const MarketBuyHeader: FC<MarketBuyHeaderProps> = memo(({ className, onRefetch }) => {
	const queryClient = useQueryClient()
	const { resetInfinityProducts, refetch } = useInfinityProducts()

	const handleRefetch = useCallback(async () => {
		resetInfinityProducts(queryClient)
		refetch()
	}, [refetch])

	return (
		<div className={clsx(cls.base, className)}>
			<div className='flex items-center gap-4'>
				<SearchInput classNames={{ input_base: cls.search }} />
				<RefreshButton onClick={handleRefetch} />
			</div>
		</div>
	)
})

MarketBuyHeader.displayName = 'MarketBuyHeader'
