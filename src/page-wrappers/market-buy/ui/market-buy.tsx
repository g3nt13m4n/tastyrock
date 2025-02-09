'use client'

import clsx from 'clsx'
import { FC, useCallback, useEffect, useRef } from 'react'

import { MarketBuyHeader } from '@/widgets/MarketBuyHeader/ui/MarketBuyHeader'

import { ProductFilters } from '@/features/ProductFilters/ui/ProductFilters'

import cls from './Market.module.sass'
import { useInfinityProducts } from '@/features/product-list/model/use-infinity-products'
import { ProductsList } from '@/features/product-list/ui/products-list'
import { Spinner } from '@nextui-org/react'
import { useInViewport } from 'ahooks'
import { useQueryClient } from '@tanstack/react-query'


const PageMarketBuy: FC = () => {

	const queryClient = useQueryClient()
	const {data, error, isFetching, isLoading, refetch, hasNextPage, isFetchingNextPage, fetchNextPage, resetInfinityProducts} = useInfinityProducts()
	const containerRef = useRef<HTMLDivElement>(null)
	const triggerRef = useRef<HTMLDivElement>(null)

	const [inViewport] = useInViewport(triggerRef, {
		root: containerRef.current,
	})

	useEffect(() => {
		if (inViewport && hasNextPage) fetchNextPage()
	}, [inViewport, hasNextPage, fetchNextPage])

	const handleRefetch = useCallback(async () => {
		resetInfinityProducts(queryClient)
		refetch()
	}, [refetch])

	const isSkeletonVisible = isLoading || (isFetching && !isFetchingNextPage)

	return (
		<div className={clsx(cls.page, 'screen-container')}>
			<MarketBuyHeader
				onRefetch={handleRefetch}
				className={cls.header}
			/>
			<ProductFilters className={cls.filters} />
			<div ref={containerRef} className={clsx(cls.list, 'overflow-y-auto scrollbar-1')}>
				<ProductsList
					data={data}
					isLoading={isSkeletonVisible}
				/>
				{hasNextPage && (
					<div ref={triggerRef} className='mt-4 flex justify-center h-8'>
						{isFetchingNextPage && <Spinner />}
					</div>
				)}
			</div>
		</div>
	)
}

export default PageMarketBuy
