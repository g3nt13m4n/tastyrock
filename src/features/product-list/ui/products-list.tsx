'use client'

import { useInfinityProducts } from '../model/use-infinity-products'
import { FC, ReactNode } from 'react'

import { ProductsListInfinity } from '@/entities/product/ui/products-list-infinity'

import { ProductsError } from './products-error'
import { ProductsNotFound } from './products-not-found'

interface ProductsListProps {
	className?: string
	sortId?: string
	additional?: ReactNode
}

export const ProductsList: FC<ProductsListProps> = ({ className, sortId = '', additional }) => {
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
			additional={additional}
		/>
	)
}
