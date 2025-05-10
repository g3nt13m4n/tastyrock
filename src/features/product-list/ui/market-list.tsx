'use client'

import { useInfinityProducts } from '../model/use-infinity-products'
import { FC, ReactNode } from 'react'

import { MarketCard } from '@/entities/product/ui/market-card'
import { ProductsListInfinity } from '@/entities/product/ui/products-list-infinity'

import { ProductsError } from './products-error'
import { ProductsNotFound } from './products-not-found'

interface MarketListProps {
	className?: string
	sortId?: string
	filtersId?: string
	additional?: ReactNode
}

export const MarketList: FC<MarketListProps> = ({
	className,
	sortId = '',
	filtersId = '',
	additional
}: MarketListProps) => {
	const { data, error, isFetching, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfinityProducts({
		sortId,
		filtersId
	})

	return (
		<ProductsListInfinity
			data={data}
			error={error}
			isLoading={isLoading}
			isFetching={isFetching}
			hasNextPage={hasNextPage}
			isFetchingNextPage={isFetchingNextPage}
			onFetchNextPage={fetchNextPage}
			notFoundComponent={<ProductsNotFound id={filtersId} />}
			errorComponent={ProductsError}
			className={className}
			additional={additional}
			renderItem={item => (
				<MarketCard
					key={item.id}
					data={item}
				/>
			)}
		/>
	)
}
