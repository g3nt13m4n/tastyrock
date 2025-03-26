import { useCartStore } from '../model/store'
import { useCart } from '../model/use-cart'
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader, useDisclosure } from '@heroui/react'
import clsx from 'clsx'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { currenciesList } from '@/entities/currency/model/items'
import { useCurrencyStore } from '@/entities/currency/model/store'

import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconClose from '@/shared/assets/icons/icon-close.svg'
import Button from '@/shared/ui/button/button'

import { CartEmpty } from './cart-empty'
import { CartList } from './cart-list'
import cls from './cart.module.sass'

interface CartDrawerProps {
	className?: string
}

const animationVariants = {
	inactive: { translateY: '200%' },
	active: { translateY: 0 }
}

export const CartDrawer: FC<CartDrawerProps> = ({ className }) => {
	const t = useTranslations()
	const currency = useCurrencyStore(state => state.currency)
	const { data } = useCart()
	const clearCart = useCartStore(state => state.clearCart)
	const { isOpen, onOpenChange } = useDisclosure()
	let hasProducts = !!data?.data.length

	return (
		<>
			<motion.div
				variants={animationVariants}
				initial='inactive'
				animate={hasProducts ? 'active' : 'inactive'}
				className={cls.drawer_trigger}
			>
				<Button
					theme='primary'
					onPress={onOpenChange}
					classNames={{ base: clsx(cls.trigger, cls.trigger_active) }}
					endContent={<IconCart className={cls.trigger_icon} />}
				>
					{currenciesList[currency]?.symbol}{' '}
					{data?.data.reduce((acc, item) => acc + item.pricing.computed, 0)?.toFixed(2) || '0'}
				</Button>
			</motion.div>
			<Drawer
				size='lg'
				isOpen={isOpen}
				onOpenChange={onOpenChange}
				placement='bottom'
				hideCloseButton
				classNames={{
					base: cls.drawer
				}}
			>
				<DrawerContent>
					{onClose => (
						<>
							<DrawerHeader className='p-4 md:p-3 flex items-center justify-between gap-3'>
								<div className={cls.title}>{t('labels.cart')}</div>
								<Button
									onPress={onClose}
									theme='transparent'
									classNames={{ base: cls.close }}
								>
									<IconClose />
								</Button>
							</DrawerHeader>
							<DrawerBody className={clsx(cls.popover_list, 'pb-3 pl-4 md:pl-3 pr-3 scrollbar-2 overscroll-none')}>
								{hasProducts ? <CartList data={data?.data} /> : <CartEmpty />}
							</DrawerBody>
							<DrawerFooter className='p-4 md:p-3 flex items-center gap-3 md:gap-2'>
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
										onPress={onClose}
										classNames={{ base: cls.btn }}
									>
										{t('cart.go_to_market')}
									</Button>
								)}
							</DrawerFooter>
						</>
					)}
				</DrawerContent>
			</Drawer>
		</>
	)
}
