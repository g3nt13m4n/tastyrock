import { useCartStore } from '../model/store'
import { useCart } from '../model/use-cart'
import { Popover, PopoverContent, PopoverTrigger } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import { currenciesList } from '@/entities/currency/model/items'
import { useCurrencyStore } from '@/entities/currency/model/store'
import { ProductCard } from '@/entities/product/ui/product-card'

import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconClose from '@/shared/assets/icons/icon-close.svg'
import Button from '@/shared/ui/button/button'

import { CartEmpty } from './cart-empty'
import cls from './cart.module.sass'

interface CartPopoverProps {
	className?: string
}

export const CartPopover: FC<CartPopoverProps> = ({ className }) => {
	const t = useTranslations()
	const currency = useCurrencyStore(state => state.currency)
	const [isOpen, setIsOpen] = useState(false)
	const { data } = useCart()
	const clearCart = useCartStore(state => state.clearCart)

	let hasProducts = !!data?.data.length
	return (
		<div className={clsx(cls.base, className)}>
			<Popover
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				placement='bottom-end'
				classNames={{
					base: cls.popover,
					content: cls.popover_content
				}}
			>
				<PopoverTrigger>
					<Button
						theme={hasProducts ? 'primary' : 'secondary-3'}
						classNames={{ base: clsx(cls.trigger, hasProducts && cls.trigger_active) }}
						endContent={<IconCart className={cls.trigger_icon} />}
					>
						{currenciesList[currency]?.symbol}{' '}
						{data?.data.reduce((acc, item) => acc + item.pricing.computed, 0)?.toFixed(2) || '0'}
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
					<div className={clsx(cls.popover_list, 'pb-3 pl-4 pr-3 scrollbar-2 overscroll-none')}>
						{hasProducts ? (
							<div className={cls.list}>
								{data?.data.map(item => (
									<ProductCard
										key={item.id}
										data={item}
									/>
								))}
							</div>
						) : (
							<CartEmpty />
						)}
					</div>
					<div className='p-4 flex items-center gap-3'>
						{hasProducts ? (
							<>
								<Button
									onPress={clearCart}
									theme='danger-1'
									classNames={{ base: cls.btn }}
								>
									{t('labels.clear')}
								</Button>
								<Button
									theme='primary'
									classNames={{ base: cls.btn }}
								>
									{t('labels.buy')}
								</Button>
							</>
						) : (
							<Button
								theme='primary'
								onPress={() => setIsOpen(false)}
								classNames={{ base: cls.btn }}
							>
								{t('cart.go_to_market')}
							</Button>
						)}
					</div>
				</PopoverContent>
			</Popover>
		</div>
	)
}
