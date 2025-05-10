import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import { getDetails } from '@/entities/product/lib/get-details'
import { getName } from '@/entities/product/lib/get-name'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import { ProductDto } from '@/shared/types/product'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import { ProductCard } from '@/shared/ui/product-card/product-card'

import cls from './sell.module.sass'

interface SellListCardProps {
	className?: string
	data: ProductDto
}

export const SellListСard: FC<SellListCardProps> = ({ data, className }) => {
	const t = useTranslations()

	const [sellPrice, setSellPrice] = useState(data.pricing.computed.toString())

	const name = getName(data.asset.names.full)
	const details = getDetails({
		isSouvenir: data.asset.isSouvenir,
		isStatTrak: data.asset.isStatTrak,
		quality: data.asset.quality,
		float: data.asset.float
	})

	return (
		<div className={clsx(cls.card, className)}>
			<ProductCard
				data={data}
				name={name || ''}
				details={details}
				disableTags
				disableRarity
				bottomZone={<div className={cls.card_bottom}>$ {data.pricing.computed}</div>}
				classNames={{ base: cls.card_product }}
			/>
			<Button
				theme='transparent'
				classNames={{ base: cls.card_close }}
			>
				<IconClose className={cls.card_close_icon} />
			</Button>
			<div className='grow pl-[18px] pr-[15px] py-3 xl:px-2.5'>
				<Input
					step='any'
					type='number'
					theme='theme-1'
					label={t('sell.selling_price')}
					outline
					value={sellPrice}
					onChange={setSellPrice}
					classNames={{
						base: cls.card_input_base,
						inputWrapper: cls.card_input_wrapper,
						input: cls.card_input,
						label: cls.card_input_label
					}}
				/>
				<div className='mt-2.5'>
					<Input
						isReadOnly
						type='number'
						theme='theme-1'
						label={
							<div className='flex justify-between gap-2'>
								<span>{t('sell.you_will_get')}</span> <span>{t('sell.commission')} 5%</span>
							</div>
						}
						outline
						value={(+sellPrice - +sellPrice * 0.05).toFixed(2)}
						onChange={() => {}}
						classNames={{
							base: cls.card_input_base,
							inputWrapper: cls.card_input_wrapper,
							input: cls.card_input,
							label: cls.card_input_label
						}}
					/>
				</div>
			</div>
		</div>
	)
}
