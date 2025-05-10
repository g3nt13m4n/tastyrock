'use client'

import { useInfinityProducts } from '../model/use-infinity-products'
import { FC, ReactNode } from 'react'

import { ProductsListInfinity } from '@/entities/product/ui/products-list-infinity'
import { SellCard } from '@/entities/product/ui/sell-card'

import { ProductsError } from './products-error'
import { ProductsNotFound } from './products-not-found'

interface SellListProps {
	className?: string
	sortId?: string
	filtersId?: string
	additional?: ReactNode
}

export const SellInventoryList: FC<SellListProps> = ({
	className,
	sortId = '',
	filtersId = '',
	additional
}: SellListProps) => {
	const { data, error, isFetching, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfinityProducts({
		sortId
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
			notFoundComponent={<ProductsNotFound />}
			errorComponent={ProductsError}
			className={className}
			additional={additional}
			renderItem={item => (
				<SellCard
					key={item.id}
					data={item}
				/>
			)}
		/>
	)
}
