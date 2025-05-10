import { useFavorites } from '../model/model/use-favorites'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { MarketCard } from '@/entities/product/ui/market-card'
import { ProductsListInfinity } from '@/entities/product/ui/products-list-infinity'

import { FavoritesError } from './favorites-error'
import { FavoritesNotFound } from './favorites-not-found'

interface FavoritesListProps {
	className?: string
}

export const FavoritesList: FC<FavoritesListProps> = ({ className }) => {
	const t = useTranslations()

	const { data, error, isFetching, isLoading, isPending, hasNextPage, isFetchingNextPage, fetchNextPage } =
		useFavorites()

	return (
		<ProductsListInfinity
			data={data}
			error={error}
			hasNextPage={hasNextPage}
			isFetchingNextPage={isFetchingNextPage}
			onFetchNextPage={fetchNextPage}
			notFoundComponent={<FavoritesNotFound />}
			errorComponent={FavoritesError}
			className={className}
			renderItem={item => <MarketCard data={item} />}
		/>
	)
}
