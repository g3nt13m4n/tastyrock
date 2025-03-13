'use client'

import { useInfinityProducts } from '../model/use-infinity-products'
import { Spinner } from '@heroui/react'
import { useInViewport } from 'ahooks'
import clsx from 'clsx'
import { FC, useEffect, useRef } from 'react'

import { ProductCard } from '@/entities/product/ui/product-card'

import { ProductsError } from './products-error'
import { ProductsListSkeletons } from './products-list-skeletons'
import cls from './products-list.module.sass'
import { ProductsNotFound } from './products-not-found'

interface ProductsListProps {
	className?: string
	sortId?: string
}

export const ProductsList: FC<ProductsListProps> = ({ className, sortId = '' }) => {
	const { data, error, isFetching, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfinityProducts({
		sortId
	})
	const containerRef = useRef<HTMLDivElement>(null)
	const triggerRef = useRef<HTMLDivElement>(null)

	const [inViewport] = useInViewport(triggerRef, {
		root: containerRef.current
	})

	useEffect(() => {
		if (inViewport && hasNextPage) fetchNextPage()
	}, [inViewport, hasNextPage, fetchNextPage])

	const isSkeletonVisible = isLoading || (isFetching && !isFetchingNextPage)

	if (isSkeletonVisible) return <ProductsListSkeletons className={clsx(cls.grid, className)} />

	if (!data?.length) return <ProductsNotFound />

	if (error) return <ProductsError error={error} />

	return (
		<div
			ref={containerRef}
			className={className}
		>
			<div className={clsx(cls.grid)}>
				{data.map(
					item =>
						item && (
							<ProductCard
								key={item.id}
								data={item}
							/>
						)
				)}
			</div>
			{hasNextPage && (
				<div
					ref={triggerRef}
					className='mt-4 flex justify-center h-8'
				>
					{isFetchingNextPage && <Spinner />}
				</div>
			)}
		</div>
	)
}
