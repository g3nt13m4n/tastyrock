'use client'

import Button from '../button/button'
import { Chip } from '../chip/chip'
import { Tooltip } from '../tooltip/tooltip'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconCartRemove from '@/shared/assets/icons/icon-cart-remove.svg'
import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconHeart from '@/shared/assets/icons/icon-heart.svg'
import IconLightning from '@/shared/assets/icons/icon-lightning.svg'
import { ProductDto, RarityType, rarity } from '@/shared/types/product'

import cls from './item-card.module.sass'

interface ItemCardProps {
	className?: string
	data: ProductDto
}

interface DescriptionItem {
	name: string
	cn?: string
}

export const ItemCard: FC<ItemCardProps> = ({ className, data }) => {
	const [inCart, setInCart] = useState(false)
	const [isFavorite, setIsFavorite] = useState(false)

	const t = useTranslations()

	const description: DescriptionItem[] = [
		{
			name: data.asset.isSouvenir ? 'Sv' : '',
			cn: cls._souvenir
		},
		{
			name: data.asset.isStatTrak ? 'ST' : '',
			cn: cls._stattrak
		},
		{
			name: data.asset.quality || '',
			cn: cls._quality
		},
		{
			name: data.asset.float?.toFixed(4) || ''
		}
	]

	const name = data.asset.names.full?.includes('|')
		? data.asset.names.full?.split('|')[1].split('(')[0]
		: data.asset.names.full

	return (
		<div
			className={clsx(
				cls.base,
				cls.card,
				`rarity_${rarity[data.asset.rarity as RarityType]}`,
				inCart && cls._incart,
				isFavorite && cls._favorite,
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
					<div
						className={clsx(cls.btn_favorite, isFavorite && cls._active)}
						onClick={() => setIsFavorite(!isFavorite)}
					>
						<IconHeart />
					</div>
					<div className={cls.details}>
						{description.map(
							item =>
								item.name && (
									<span
										key={item.name}
										className={cls.details_item}
									>
										<span className={item.cn || ''}>{item.name}</span>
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
							inCart ? <IconCartRemove className={cls.btn_buy_icon} /> : <IconCart className={cls.btn_buy_icon} />
						}
						classNames={{
							base: clsx(cls.btn_buy, inCart && cls._active)
						}}
						onClick={() => setInCart(!inCart)}
					>
						$ {data.pricing.computed}
					</Button>
				</div>
			</div>
		</div>
	)
}
