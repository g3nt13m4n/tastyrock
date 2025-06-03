'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import { Steps } from '@/entities/steps/ui/steps'

import TradeOfferPic from '@/shared/assets/images/trade-offer.png'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalRandomBoxWinProps {
	className?: string
}

export const ModalRandomBoxWin: FC<ModalRandomBoxWinProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Random Box выигрыш
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: clsx(
						'relative max-w-[380px] overflow-hidden',
						'after:absolute after:top-0 after:left-0 after:w-1/2 after:h-1/2 after:bg-primary/90 after:rounded-full after:-translate-x-[80%] after:-translate-y-1/4 after:blur-[60px]'
					),
					body: 'pt-4 px-10 pb-8 md:px-5	flex items-center justify-center text-center gap-0'
				}}
			>
				<h2 className={cls_m.title_common}>Random Box</h2>
				<p className='font-primary-med text-base text-[#b2b0bc]'>Поздравляем, вы выиграли!</p>
				<Image
					src='/images/skin-example-2.png'
					width={274}
					height={110}
					alt='skin'
					className='mt-10 max-w-[270px] w-full leading-[0]'
				/>
				<p className='mt-10 font-primary-bold text-lg text-white'>AK-47</p>
				<p className={clsx(cls_m.text_common, 'mt-1')}>Нефритовый реагент</p>
				<strong className='mt-4 font-primary-heavy text-[19px] text-primary'>$3.750</strong>
				<Button
					theme='primary'
					classNames={{ base: clsx(cls_m.btn, 'mt-6 px-4 uppercase') }}
				>
					в инвентарь ›
				</Button>
			</AppModal>
		</>
	)
}
