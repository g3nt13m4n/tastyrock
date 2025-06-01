'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import PlaceholderPic from '@/shared/assets/images/item-placeholder.png'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalCannotAcceptBetProps {
	className?: string
}

export const ModalCannotAcceptBet: FC<ModalCannotAcceptBetProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Мы не можем принять ставку
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[500px]',
					body: 'px-10 pb-10 md:px-4 md:pb-8 flex items-center justify-center text-center gap-0'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'mt-4')}>К сожалению, мы не можем принять эту ставку</h2>
				<Image
					src={PlaceholderPic}
					alt='placeholder'
					width={88}
					height={88}
					className='mt-8 shrink-0 max-w-[88px] w-full aspect-square'
				/>
				<p className={clsx(cls_m.text_common, 'mt-8 [&_strong]:text-[#83d457]')}>
					Современные технологии достигли такого уровня что начало повседневной <strong>Пополните баланс на $90</strong>{' '}
					позиции требует анализа форм воздействия.
				</p>
				<div className='mt-8 grid grid-cols-2 md:grid-cols-1 gap-5 md:gap-4'>
					<Button
						theme='primary'
						classNames={{ base: clsx(cls_m.btn, 'px-4 uppercase') }}
					>
						Пополнить баланс ›
					</Button>
					<Button
						theme='primary-outline'
						classNames={{ base: clsx(cls_m.btn, 'px-4 uppercase') }}
					>
						Перейти к торговле
					</Button>
				</div>
			</AppModal>
		</>
	)
}
