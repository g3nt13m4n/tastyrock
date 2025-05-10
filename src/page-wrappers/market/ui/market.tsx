'use client'

import clsx from 'clsx'
import { FC } from 'react'

import { MarketHeader } from '@/widgets/market-header/ui/market-header'

import { CartDrawer } from '@/features/cart/ui/cart-drawer'
import { useFavoriteStore } from '@/features/favorites-list/model/model/store'
import { FavoritesList } from '@/features/favorites-list/ui/favorites-list'
import { ProductFilters } from '@/features/product-filters/ui/product-filters'
import { MarketList } from '@/features/product-list/ui/market-list'

import { PromoSlider } from '@/entities/promo-slider/ui/promo-slider'
import { UpdateCard } from '@/entities/update-card/ui/update-card'

import { Media } from '@/shared/ui/media/media'

import cls from './market.module.sass'

const SORT_ID: string = 'market-product-sort'
const FILTERS_ID: string = 'market-filters'

const PageMarket: FC = () => {
	const favoriteIsActive = useFavoriteStore(state => state.active)

	return (
		<>
			<div className={clsx(cls.page, 'screen-container')}>
				<div className={cls.header}>
					<MarketHeader sortId={SORT_ID} />
				</div>
				<Media
					greaterThanOrEqual='lg'
					className={clsx(cls.filters, 'overflow-hidden h-full')}
				>
					<ProductFilters
						className='h-full'
						filtersId={FILTERS_ID}
					/>
				</Media>
				<div className={clsx(cls.list, 'overflow-y-auto overscroll-none scrollbar-1')}>
					{favoriteIsActive ? (
						<FavoritesList />
					) : (
						<MarketList
							filtersId={FILTERS_ID}
							additional={
								<>
									<UpdateCard className={cls.update} />
									<PromoSlider className={cls.promo} />
								</>
							}
							sortId={SORT_ID}
						/>
					)}
				</div>
			</div>
			<Media lessThan='lg'>
				<CartDrawer />
			</Media>
		</>
	)
}

export default PageMarket
