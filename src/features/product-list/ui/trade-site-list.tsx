'use client'

import { useInfinityProducts } from '../model/use-infinity-products'
import { FC, ReactNode } from 'react'

import { ProductsListInfinity } from '@/entities/product/ui/products-list-infinity'
import { TradeCard } from '@/entities/product/ui/trade-card'

import { ProductsError } from './products-error'
import { ProductsNotFound } from './products-not-found'

interface TradeSiteProps {
	className?: string
	sortId?: string
	filtersId?: string
	additional?: ReactNode
}

export const TradeSiteList: FC<TradeSiteProps> = ({
	className,
	sortId = '',
	filtersId = '',
	additional
}: TradeSiteProps) => {
	const { data, error, isFetching, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfinityProducts({
		sortId,
		filtersId,
		keys: ['trade-site']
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
				<TradeCard
					key={item.id}
					data={item}
				/>
			)}
		/>
	)
}
