'use client'

import { getDetails } from '../lib/get-details'
import { getName } from '../lib/get-name'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useCallback } from 'react'

import { useCartStore } from '@/features/cart/model/store'
import { useFavoriteStore } from '@/features/favorites-list/model/model/store'

import IconCartRemove from '@/shared/assets/icons/icon-cart-remove.svg'
import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconLightning from '@/shared/assets/icons/icon-lightning.svg'
import { ProductDto, RarityType, rarity } from '@/shared/types/product'
import Button from '@/shared/ui/button/button'
import { Chip } from '@/shared/ui/chip/chip'
import { FavoriteButton } from '@/shared/ui/favorite-button/favorite-button'
import { ProductCard } from '@/shared/ui/product-card/product-card'
import { Tooltip } from '@/shared/ui/tooltip/tooltip'

import cls from './product.module.sass'

interface MarketCardProps {
	className?: string
	data: ProductDto
}

export const MarketCard: FC<MarketCardProps> = ({ className, data }) => {
	const [addToCart, isInCart, removeFromCart] = useCartStore(state => [
		state.addToCart,
		state.isInCart,
		state.removeFromCart
	])
	const [addToFavorite, removeFromFavorite, isItFavorite] = useFavoriteStore(state => [
		state.addToFavorite,
		state.removeFromFavorite,
		state.isItFavorite
	])

	const t = useTranslations()

	const details = getDetails({
		isSouvenir: data.asset.isSouvenir,
		isStatTrak: data.asset.isStatTrak,
		quality: data.asset.quality,
		float: data.asset.float
	})

	const name = getName(data.asset.names.full)

	const handleActionButton = useCallback(
		(id: number) => {
			isInCart(id) ? removeFromCart(id) : addToCart(id)
		},
		[addToCart, isInCart, removeFromCart]
	)

	const handleFavoriteButton = useCallback(
		(id: number) => {
			isItFavorite(data.id) ? removeFromFavorite(id) : addToFavorite(id)
		},
		[addToFavorite, isItFavorite, removeFromFavorite]
	)

	return (
		<ProductCard
			data={data}
			name={name || ''}
			details={details}
			enableFavorite
			isActive={isInCart(data.id)}
			isFavorite={isItFavorite(data.id)}
			handleFavorite={handleFavoriteButton}
			bottomZone={
				<Button
					theme='secondary-2'
					endContent={
						isInCart(data.id) ? (
							<IconCartRemove className={cls.btn_bottom_icon} />
						) : (
							<IconCart className={cls.btn_bottom_icon} />
						)
					}
					classNames={{
						base: clsx(cls.btn_bottom, cls._between, isInCart(data.id) && cls._active)
					}}
					onPress={() => handleActionButton(data.id)}
				>
					$ {data.pricing.computed}
				</Button>
			}
		/>
	)
}
