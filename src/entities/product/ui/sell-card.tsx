'use client'

import { getDetails } from '../lib/get-details'
import { getName } from '../lib/get-name'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconLightning from '@/shared/assets/icons/icon-lightning.svg'
import { ProductDto } from '@/shared/types/product'
import Button from '@/shared/ui/button/button'
import { ProductCard } from '@/shared/ui/product-card/product-card'

import cls from './product.module.sass'

interface SellCardProps {
	className?: string
	data: ProductDto
}

export const SellCard: FC<SellCardProps> = ({ className, data }) => {
	const [isSell, setIsSell] = useState(false)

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
			isActive={isSell}
			disableTags
			bottomZone={
				<Button
					theme='secondary-2'
					classNames={{
						base: clsx(cls.btn_bottom, cls._between, isSell && cls._active)
					}}
					endContent={<IconLightning className={cls.btn_bottom_icon} />}
					onPress={() => setIsSell(!isSell)}
				>
					$ {data.pricing.computed}
				</Button>
			}
		/>
	)
}
