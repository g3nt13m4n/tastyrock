'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import { ModeSign } from '@/features/mode-switcher/ui/mode-sign'

import IconInfo from '@/shared/assets/icons/icon-error.svg'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalPaymentTradeProps {
	className?: string
}

export const ModalPaymentTrade: FC<ModalPaymentTradeProps> = ({ className }) => {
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
				Пополнение трейд
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[880px] md:max-w-[370px]',
					body: 'pt-[2px] px-10 pb-6 md:px-5 md:pb-5'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'w-full [&_b]:text-primary')}>
					Добавьте <b>$9.700</b> для совершения обмена
				</h2>
				<div className='grid grid-cols-[1fr_45%] gap-10 md:grid-cols-1 md:gap-3'>
					<div>
						<Input
							type='number'
							value={value}
							onChange={setValue}
							theme='theme-1'
							label={<div className={cls_m.text_common}>Введите сумму пополнения</div>}
							classNames={{
								base: clsx(cls_m.input, cls_m.theme_1),
								inputWrapper: cls_m.input_wrapper,
								input: cls_m.input_input
							}}
							endContent={<div className='pr-2 font-primary-bold'>$</div>}
						/>
						<div className='mt-7 md:mt-5'>
							<p className={clsx(cls_m.text_common)}>Выберите способ оплаты</p>
							<div className='mt-3 grid grid-cols-3 gap-2'>
								{Array(9)
									.fill('')
									.map((_, index) => (
										<div
											key={index}
											onClick={() => setPay(index)}
											className={clsx(
												'rounded-md border h-[68px] p-1 flex items-center justify-center duration-200 cursor-pointer',
												pay === index ? 'border-primary bg-[#2C2A34] scale-95' : 'border-transparent bg-[#373541]'
											)}
										>
											<Image
												src='/images/pay-mastercard.png'
												width={78}
												height={42}
												alt='pay'
												className='max-w-full'
											/>
										</div>
									))}
							</div>
						</div>
					</div>
					<div>
						<div className='rounded-md py-6 px-7 bg-bg-2'>
							<div className='flex items-center justify-between gap-3'>
								<div>
									<h3 className='font-primary-bold text-base text-white'>Режим обмена</h3>
									<div className='font-primary-med text-[13px] text-[#87868d]'>Вы пополняете Trade balance</div>
								</div>
								<ModeSign
									type='trade'
									withIcon={false}
								/>
							</div>
							<div className='mt-5 grid grid-cols-1 gap-1.5'>
								<div className='rounded-md py-3 px-4 flex justify-between gap-2 bg-secondary-1 font-primary-med text-[13px] text-white'>
									<span className='text-[#87868d]'>Способ оплаты:</span>
									<span>MasterCard</span>
								</div>
								<div className='rounded-md py-3 px-4 flex justify-between gap-2 bg-secondary-1 font-primary-med text-[13px] text-white'>
									<span className='text-[#87868d]'>Сумма платежа:</span>
									<span>$9.700</span>
								</div>
							</div>
							<div className='mt-6 md:text-center'>
								<div className='font-primary-bold text-[21px] text-primary'>$9.700</div>
								<div className='font-primary-med text-[13px] text-white'>Зачислится на баланс</div>
							</div>
							<Button
								theme='primary'
								classNames={{
									base: clsx(cls_m.btn, 'mt-6 md:w-full px-4 uppercase')
								}}
							>
								пополнить на сумму $9.700
							</Button>
						</div>
						<div className='mt-4 flex items-center justify-end gap-2'>
							<div className='font-primary-med text-[13px] text-[#87868d] text-right'>
								Нажимая <span className='text-primary'>«Пополнить»</span>,вы соглашаетесть с{' '}
								<a
									href='#'
									className='text-white'
								>
									Политикой возврата
								</a>
							</div>
							<IconInfo className='shrink-0 w-7 h-8 text-[#696870]' />
						</div>
					</div>
				</div>
			</AppModal>
		</>
	)
}
