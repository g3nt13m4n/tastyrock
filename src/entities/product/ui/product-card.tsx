'use client'

import { getDescription } from '../lib/get-description'
import { getName } from '../lib/get-name'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useCallback, useState } from 'react'

import { useCartStore } from '@/features/cart/model/store'
import { useFavoriteStore } from '@/features/favorites-list/model/model/store'

import IconCartRemove from '@/shared/assets/icons/icon-cart-remove.svg'
import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconLightning from '@/shared/assets/icons/icon-lightning.svg'
import { ProductDto, RarityType, rarity } from '@/shared/types/product'
import Button from '@/shared/ui/button/button'
import { Chip } from '@/shared/ui/chip/chip'
import { FavoriteButton } from '@/shared/ui/favorite-button/favorite-button'
import { Tooltip } from '@/shared/ui/tooltip/tooltip'

import cls from './product.module.sass'

interface ProductCardProps {
	className?: string
	data: ProductDto
}

export const ProductCard: FC<ProductCardProps> = ({ className, data }) => {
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

	const description = getDescription({
		isSouvenir: data.asset.isSouvenir,
		isStatTrak: data.asset.isStatTrak,
		quality: data.asset.quality,
		float: data.asset.float
	})

	const name = getName(data.asset.names.full)

	const handleActionButton = useCallback(
		(id: number) => {
			console.log('handle')
			isInCart(id) ? removeFromCart(id) : addToCart(id)
		},
		[addToCart, isInCart, removeFromCart]
	)

	const handleFavoriteButton = useCallback(
		(id: number) => {
			isItFavorite(id) ? removeFromFavorite(id) : addToFavorite(id)
		},
		[addToFavorite, isItFavorite, removeFromFavorite]
	)

	return (
		<div
			className={clsx(
				cls.base,
				cls.card,
				`rarity_${rarity[data.asset.rarity as RarityType]}`,
				isInCart(data.id) && cls._incart,
				isItFavorite(data.id) && cls._favorite,
				className
			)}
		>
			<div className={cls.top}>
				<div className={cls.tag_list}>
					{Math.round(data.pricing.discount * 100) > 0 && (
						<Tooltip
							theme='theme-1'
							placement='bottom'
							classNames={{
								base: cls.tag_popover,
								content: cls.popover_content
							}}
							content={t('product.discount')}
						>
							<Chip
								theme='green'
								classNames={{ base: cls.tag, content: cls.tag_content }}
							>
								-{Math.round(data.pricing.discount * 100)}%
							</Chip>
						</Tooltip>
					)}
					{data.seller.delivery.speed === 'fast' && (
						<Tooltip
							theme='theme-1'
							placement='bottom'
							classNames={{
								base: cls.tag_popover,
								content: cls.popover_content
							}}
							content={t('product.delivery.fast')}
						>
							<Chip
								theme='purple'
								classNames={{ base: cls.tag, content: cls.tag_content }}
								startContent={<IconLightning className={cls.tag_icon} />}
							>
								{data.seller.delivery.medianTime &&
									t('units.minute.shortest', { value: Math.ceil(data.seller.delivery.medianTime) })}
							</Chip>
						</Tooltip>
					)}
					{data.seller.delivery.speed === 'instant' && (
						<Tooltip
							theme='theme-1'
							placement='bottom'
							classNames={{
								base: cls.tag_popover,
								content: cls.popover_content
							}}
							content={t('product.delivery.instant')}
						>
							<Chip
								theme='purple-2'
								classNames={{ base: cls.tag, content: cls.tag_content }}
								startContent={<IconLightning className={cls.tag_icon} />}
							>
								{t('units.minute.shortest', { value: 1 })}
							</Chip>
						</Tooltip>
					)}
				</div>
				<div className={cls.attach_list}>
					{data.stickers &&
						data.stickers.map(
							(item, i) =>
								item && (
									// eslint-disable-next-line @next/next/no-img-element
									<img
										key={item.name + i}
										src={item.image}
										alt={item.name}
										className={cls.attach_sticker}
										loading='lazy'
									/>
								)
						)}
				</div>
			</div>
			<div className={cls.image}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src={`${data.asset.images.steam}/240fx180f`}
					alt={data.asset.names.full || ''}
					loading='lazy'
				/>
			</div>
			<div className={cls.inner}>
				{data.keychains && (
					<div className={cls.keychain_list}>
						{data.keychains.map((item, i) => (
							<div
								className={cls.keychain}
								key={item.name + i}
							>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={item.image}
									alt={item.name}
									loading='lazy'
								/>
							</div>
						))}
					</div>
				)}
				<div className={cls.description}>
					<FavoriteButton
						isActive={isItFavorite(data.id)}
						setIsActive={() => handleFavoriteButton(data.id)}
						className={clsx(cls.btn_favorite, isItFavorite(data.id) && cls._active)}
					/>
					<div className={cls.details}>
						{description.map(
							item =>
								item.name && (
									<span
										key={item.name}
										className={cls.details_item}
									>
										<span className={cls[item.cn || '']}>{item.name}</span>
									</span>
								)
						)}
					</div>
					{name && (
						<Tooltip
							theme='theme-1'
							classNames={{
								base: cls.name_popover,
								content: cls.popover_content,
								trigger: cls.name_popover_trigger
							}}
							content={data.asset.names.full}
						>
							<div className={cls.name}>{name}</div>
						</Tooltip>
					)}
				</div>
				<div className={cls.action}>
					<Button
						theme='secondary-2'
						endContent={
							isInCart(data.id) ? (
								<IconCartRemove className={cls.btn_buy_icon} />
							) : (
								<IconCart className={cls.btn_buy_icon} />
							)
						}
						classNames={{
							base: clsx(cls.btn_buy, isInCart(data.id) && cls._active)
						}}
						onPress={() => handleActionButton(data.id)}
					>
						$ {data.pricing.computed}
					</Button>
				</div>
			</div>
		</div>
	)
}
