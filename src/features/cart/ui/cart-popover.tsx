import { staticCartList } from '../model/items'
import { Popover, PopoverContent, PopoverTrigger } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import { currenciesList } from '@/entities/currency/model/items'
import { useCurrencyStore } from '@/entities/currency/model/store'

import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconClose from '@/shared/assets/icons/icon-close.svg'
import Button from '@/shared/ui/button/button'
import { ItemCard } from '@/shared/ui/item-card/item-card'

import cls from './cart.module.sass'

interface CartPopoverProps {
	className?: string
}

export const CartPopover: FC<CartPopoverProps> = ({ className }) => {
	const t = useTranslations()
	const currency = useCurrencyStore(state => state.currency)
	const [isOpen, setIsOpen] = useState(false)
	let hasProducts = !!staticCartList.length
	return (
		<div className={clsx(cls.base, className)}>
			<Popover
				isOpen={isOpen && !!hasProducts}
				onOpenChange={setIsOpen}
				placement='bottom-end'
				classNames={{
					base: cls.popover,
					content: cls.popover_content
				}}
			>
				<PopoverTrigger>
					<Button
						isDisabled={!hasProducts}
						theme={hasProducts ? 'primary' : 'secondary-3'}
						classNames={{ base: clsx(cls.trigger, hasProducts && cls.trigger_active) }}
						endContent={<IconCart className={cls.trigger_icon} />}
					>
						{currenciesList[currency]?.symbol} {staticCartList.reduce((acc, item) => acc + item.pricing.computed, 0)}
					</Button>
				</PopoverTrigger>
				<PopoverContent>
					<div className='p-4 flex items-center justify-between gap-3'>
						<div className={cls.popover_title}>{t('labels.cart')}</div>
						<Button
							onPress={() => setIsOpen(false)}
							theme='transparent'
							classNames={{ base: cls.popover_close }}
						>
							<IconClose />
						</Button>
					</div>
					<div className={clsx(cls.popover_list, 'pb-3 pl-4 pr-3 scrollbar-2  overscroll-none')}>
						{staticCartList.map(item => (
							<ItemCard
								key={item.id}
								data={item}
							/>
						))}
					</div>
					<div className='p-4'>
						<Button
							theme='primary'
							classNames={{ base: 'rounded-[6px] w-full h-[44px] px-4 font-primary-bold text-base' }}
						>
							{t('labels.buy')}
						</Button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	)
}
