'use client'

import { getDetails } from '../lib/get-details'
import { getName } from '../lib/get-name'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useCallback, useState } from 'react'

import IconCartRemove from '@/shared/assets/icons/icon-cart-remove.svg'
import IconCart from '@/shared/assets/icons/icon-cart.svg'
import { ProductDto } from '@/shared/types/product'
import { ClassnamesConfig } from '@/shared/types/utility'
import Button from '@/shared/ui/button/button'
import { ProductCard } from '@/shared/ui/product-card/product-card'

import cls from './product.module.sass'

type ClassnamesKeys = 'base' | 'image' | 'button' | 'description' | 'attach_list' | 'sticker' | 'top'

interface TradeCardProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	data: ProductDto
}

export const TradeCard: FC<TradeCardProps> = ({ classNames, data }) => {
	const [isActive, setIsActive] = useState(false)

	const t = useTranslations()

	const details = getDetails({
		isSouvenir: data.asset.isSouvenir,
		isStatTrak: data.asset.isStatTrak,
		quality: data.asset.quality,
		float: data.asset.float
	})

	const name = getName(data.asset.names.full)

	return (
		<ProductCard
			data={data}
			name={name || ''}
			details={details}
			isActive={isActive}
			disableTags
			classNames={{
				base: clsx(cls.card, classNames?.base),
				image: classNames?.image,
				description: classNames?.description,
				attach_list: classNames?.attach_list,
				sticker: classNames?.sticker,
				top: classNames?.top
			}}
			bottomZone={
				<Button
					theme='secondary-2'
					endContent={
						isActive ? <IconCartRemove className={cls.btn_bottom_icon} /> : <IconCart className={cls.btn_bottom_icon} />
					}
					classNames={{
						base: clsx(cls.btn_bottom, cls._between, classNames?.button, isActive && cls._active)
					}}
					onPress={() => setIsActive(!isActive)}
				>
					$ {data.pricing.computed}
				</Button>
			}
		/>
	)
}
