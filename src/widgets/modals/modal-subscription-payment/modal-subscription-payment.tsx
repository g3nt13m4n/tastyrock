'use client'

import { Divider } from '@heroui/react'
import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import IconLock from '@/shared/assets/icons/icon-lock.svg'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalSubscriptionPaymentProps {
	className?: string
}

export const ModalSubscriptionPayment: FC<ModalSubscriptionPaymentProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [value, setValue] = useState('')
	const [pay, setPay] = useState(0)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Оплата подписки
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[540px] md:max-w-[370px]',
					body: 'p-0 flex items-center justify-center text-center gap-0'
				}}
			>
				<div className='px-11 pb-4 md:px-5'>
					<h2 className={cls_m.title_big}>Оплата подписки</h2>
					<p className={clsx(cls_m.text_common)}>Выберите способ оплаты</p>
					<div className='mt-3 grid grid-cols-3 gap-4 md:gap-3'>
						{Array(6)
							.fill('')
							.map((_, index) => (
								<div
									key={index}
									onClick={() => setPay(index)}
									className={clsx(
										'rounded-md border h-16 md:h-10 p-1 flex items-center justify-center bg-[#2A2834] duration-200 transition-[border-color] cursor-pointer',
										pay === index ? 'border-primary' : 'border-transparent'
									)}
								>
									<Image
										src='/images/pay-mir.png'
										width={64}
										height={19}
										alt='pay'
										className='max-w-full md:max-w-[40px]'
									/>
								</div>
							))}
					</div>
					<Input
						value={value}
						onChange={setValue}
						theme='theme-1'
						label={<p className={clsx(cls_m.text_common)}>Введите купон/промокод (если есть)</p>}
						classNames={{
							base: clsx(cls_m.input, cls_m.theme_1, cls_m._big, 'mt-7 md:mt-5'),
							inputWrapper: cls_m.input_wrapper,
							input: cls_m.input_input
						}}
					/>
					<div className='mt-2.5'>
						<div className='py-1 flex justify-between font-primary-med text-[12px] text-[#82808d]'>
							<span>Рыночная цена</span>
							<div className='text-right'>$ 90.7</div>
						</div>
						<Divider className='bg-[#3B3A44]' />
						<div className='py-1 flex justify-between font-primary-med text-[12px] text-[#82808d]'>
							<span>Вы экономите на этой покупке</span>
							<div className='text-right'>$ 3.05</div>
						</div>
						<Divider className='bg-[#3B3A44]' />
						<div className='py-1 flex justify-between font-primary-med text-[14px] text-white'>
							<span>Всего к оплате</span>
							<div className='text-right'>$ 90.7</div>
						</div>
					</div>
					<Button
						theme='primary'
						classNames={{ base: clsx(cls_m.btn, 'mt-7 w-full px-4 uppercase') }}
					>
						<IconLock className='shrink-0 w-5 h-5' />
						<span>Заплатить сейчас</span>
					</Button>
					<p className={clsx(cls_m.text_small, 'mt-4 [&_a]:text-white')}>
						Нажимая на кнопку Подтвердить покупку, вы соглашаетесь с нашими <a href='#'>Условиями использования</a> и
						подтверждаете, что прочли нашу <a href='#'>Политику конфеденциальности</a>
					</p>
				</div>
				<div className='w-full p-4 flex flex-col items-center justify-center gap-4 bg-[#2C2A35]'>
					<Image
						src='/images/trustpilot.png'
						width={90}
						height={42}
						alt='trustpilot'
						className='max-w-[90px] w-full leading-[0]'
					/>
					<div className='font-primary-med text-xs [&_strong]:text-white text-[#aeacb8]'>
						<p>
							<strong>5.0</strong> рейтинг
						</p>
						<p>
							На основе <strong>15.000</strong> отзывов
						</p>
					</div>
				</div>
			</AppModal>
		</>
	)
}
