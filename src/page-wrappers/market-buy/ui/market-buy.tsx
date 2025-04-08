'use client'

import clsx from 'clsx'
import { FC } from 'react'

import { MarketBuyHeader } from '@/widgets/market-buy-header/ui/market-buy-header'

import { CartDrawer } from '@/features/cart/ui/cart-drawer'
import { useFavoriteStore } from '@/features/favorites-list/model/model/store'
import { FavoritesList } from '@/features/favorites-list/ui/favorites-list'
import { ProductFilters } from '@/features/product-filters/ui/product-filters'
import { ProductsList } from '@/features/product-list/ui/products-list'

import { PromoSlider } from '@/entities/promo-slider/ui/promo-slider'
import { UpdateCard } from '@/entities/update-card/ui/update-card'

import { Media } from '@/shared/ui/media/media'

import cls from './market.module.sass'

const SORT_ID: string = 'market-product-sort'

const PageMarketBuy: FC = () => {
	const favoriteIsActive = useFavoriteStore(state => state.active)

	return (
		<>
			<div className={clsx(cls.page, 'screen-container')}>
				<div className={cls.header}>
					<MarketBuyHeader sortId={SORT_ID} />
				</div>
				<Media
					greaterThanOrEqual='lg'
					className={clsx(cls.filters, 'overflow-hidden h-full')}
				>
					<ProductFilters className='h-full' />
				</Media>
				<div className={clsx(cls.list, 'overflow-y-auto scrollbar-1')}>
					{favoriteIsActive ? (
						<FavoritesList />
					) : (
						<ProductsList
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

export default PageMarketBuy
