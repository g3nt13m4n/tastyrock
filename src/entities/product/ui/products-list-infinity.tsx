'use client'

import { Spinner } from '@heroui/react'
import { useInViewport } from 'ahooks'
import clsx from 'clsx'
import { FC, ReactElement, ReactNode, useEffect, useRef } from 'react'

import cls from './products-list-infinity.module.sass'
import { ProductsListSkeletons } from './products-list-skeletons'

interface ProductsListInfinityProps<T> {
	className?: string
	hasNextPage: boolean
	isFetchingNextPage: boolean
	isLoading?: boolean
	isFetching?: boolean
	onFetchNextPage: () => void
	data: T[] | undefined
	error: Error | null
	renderItem: (item: T) => ReactNode
	notFoundComponent: ReactElement
	errorComponent: FC<{ error: Error }>
	additional?: ReactNode
}

export const ProductsListInfinity = <T,>({
	className,
	hasNextPage,
	onFetchNextPage,
	isFetching,
	isLoading,
	isFetchingNextPage,
	data,
	error,
	renderItem,
	notFoundComponent: NotFound,
	errorComponent: Error,
	additional
}: ProductsListInfinityProps<T>) => {
	const containerRef = useRef<HTMLDivElement>(null)
	const triggerRef = useRef<HTMLDivElement>(null)
	const [inViewport] = useInViewport(triggerRef, {
		root: containerRef.current
	})

	const isSkeletonVisible = isLoading || (isFetching && !isFetchingNextPage)

	useEffect(() => {
		if (inViewport && hasNextPage) onFetchNextPage()
	}, [inViewport, hasNextPage, onFetchNextPage])

	if (isSkeletonVisible) return <ProductsListSkeletons className={clsx(cls.grid, className)} />

	if (!data?.length) return NotFound

	if (error) return <Error error={error} />

	return (
		<div
			ref={containerRef}
			className={className}
		>
			<div className={cls.grid}>
				{additional}
				{data.map(item => item && renderItem(item))}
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
