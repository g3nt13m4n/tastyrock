'use client'

import Button from '../button/button'
import { Chip } from '../chip/chip'
import { FavoriteButton } from '../favorite-button/favorite-button'
import { Tooltip } from '../tooltip/tooltip'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, ReactNode, useState } from 'react'

import IconCartRemove from '@/shared/assets/icons/icon-cart-remove.svg'
import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconHeart from '@/shared/assets/icons/icon-heart.svg'
import IconLightning from '@/shared/assets/icons/icon-lightning.svg'
import { ProductDto, RarityType, rarity } from '@/shared/types/product'
import { ClassnamesConfig } from '@/shared/types/utility'

import cls from './product-card.module.sass'

export interface DetailsProps {
	name: string
	cn?: string
}

interface ProductCardProps {
	className?: string
	data: ProductDto
	name?: string
	disableDetails?: boolean
	details?: DetailsProps[]
	disableTags?: boolean
	disableStickers?: boolean
	disableKeychains?: boolean
	enableFavorite?: boolean
	isFavorite?: boolean
	isActive?: boolean
	isSelected?: boolean
	handleFavorite?: (id: number) => void
	bottomZone?: ReactNode
}

export const ProductCard: FC<ProductCardProps> = ({
	className,
	data,
	name,
	details,
	disableDetails,
	disableTags,
	disableStickers,
	disableKeychains,
	enableFavorite,
	isFavorite,
	isActive,
	handleFavorite,
	bottomZone
}) => {
	const t = useTranslations()

	return (
		<div
			className={clsx(
				cls.base,
				cls.card,
				`rarity_${rarity[data.asset.rarity as RarityType]}`,
				isFavorite && cls._favorite,
				isActive && cls._active,
				className
			)}
		>
			<div className={cls.top}>
				{!disableTags && (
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
				)}
				{!disableStickers && (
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
				)}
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
				{!disableKeychains && data.keychains && (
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
					{enableFavorite && (
						<FavoriteButton
							className={clsx(cls.btn_favorite)}
							isActive={isFavorite || false}
							setIsActive={() => handleFavorite?.(data.id)}
						/>
					)}
					{!disableDetails && (
						<div className={cls.details}>
							{details?.map(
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
					)}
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
				<div className={cls.bottom}>{bottomZone}</div>
			</div>
		</div>
	)
}
