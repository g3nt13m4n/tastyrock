'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import MonetPic from '@/shared/assets/images/dollar-monet-2.png'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalAddFundsToMarketProps {
	className?: string
}

export const ModalAddFundsToMarket: FC<ModalAddFundsToMarketProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Добавление средств в рыночный режим
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[500px]',
					body: 'px-10 pb-10 md:px-4 md:pb-8 flex items-center justify-center text-center gap-0'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'mt-4')}>Добавление средств в рыночный режим</h2>
				<Image
					src={MonetPic}
					alt='funds'
					width={105}
					height={106}
					className='mt-8 md:mt-4 shrink-0 max-w-[105px] w-full aspect-square'
				/>
				<p className='mt-8 font-primary-bold text-[15px] text-white [&_strong]:text-[#f8b95e]'>
					Отлично! Зачислено <strong>$970</strong> долларов
				</p>
				<p className={clsx(cls_m.text_common, 'mt-4')}>Детали транзакции вы можете посмотреть в личном кабинете</p>
				<Button
					theme='primary'
					classNames={{ base: clsx(cls_m.btn, 'mt-7 px-4') }}
				>
					Перейти в магазин ›
				</Button>
			</AppModal>
		</>
	)
}
