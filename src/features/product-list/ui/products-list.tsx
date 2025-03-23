'use client'

import { useInfinityProducts } from '../model/use-infinity-products'
import { FC } from 'react'

import { ProductsListInfinity } from '@/entities/product/ui/products-list-infinity'

import { ProductsError } from './products-error'
import { ProductsNotFound } from './products-not-found'

interface ProductsListProps {
	className?: string
	sortId?: string
}

export const ProductsList: FC<ProductsListProps> = ({ className, sortId = '' }) => {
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
			notFoundComponent={ProductsNotFound}
			errorComponent={ProductsError}
			className={className}
		/>
	)
}
