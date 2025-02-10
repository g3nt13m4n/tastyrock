'use client'

import { infiniteQueryOptions, useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { FC, memo, useCallback } from 'react'

import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'

import { RefreshButton } from '@/entities/RefreshButton/ui/RefreshButton'
import { SearchInput } from '@/entities/SearchInput/ui/SearchInput'

import cls from './MarketBuyHeader.module.sass'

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
				<SearchInput className={cls.search} />
				<RefreshButton onClick={handleRefetch} />
			</div>
		</div>
	)
})

MarketBuyHeader.displayName = 'MarketBuyHeader'
