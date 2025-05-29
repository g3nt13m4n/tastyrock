'use client'

import { Spinner } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalPaymentWaitingProps {
	className?: string
}

export const ModalPaymentWaiting: FC<ModalPaymentWaitingProps> = ({ className }) => {
	const t = useTranslations()
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Ожидание оплаты
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[550px]',
					body: 'min-h-[350px] flex items-center justify-center text-center gap-0'
				}}
			>
				<Spinner
					variant='default'
					classNames={{
						wrapper: 'w-[50px] h-[50px]',
						circle1: 'z-[2] border-l-primary',
						circle2: 'animate-[none] border-solid border-[#4B4856]'
					}}
				/>
				<h2 className='mt-5 font-primary-heavy uppercase text-2xl md:text-lg text-white'>Ожидание оплаты</h2>
				<p className='mt-2.5 font-primary-bold text-base text-white'>Добавление средств в рыночный режим</p>
				<p className='mt-2.5 font-primary-med text-sm text-[#87868d]'>
					Если всплывающее окно оплаты не появилось, нажмите кнопку
				</p>
				<Button
					theme='primary'
					classNames={{ base: clsx(cls_m.btn, 'mt-7 px-5 uppercase') }}
				>
					Перейти к оплате
				</Button>
			</AppModal>
		</>
	)
}
