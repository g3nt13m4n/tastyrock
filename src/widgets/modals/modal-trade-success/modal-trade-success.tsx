'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalTradeSuccessProps {
	className?: string
}

export const ModalTradeSuccess: FC<ModalTradeSuccessProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Обмен успешно завершен
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[520px] md:max-w-[370px] sm:max-w-[320px]',
					body: 'pt-0 px-8 pb-8 md:px-5 md:pb-7 flex items-center justify-center text-center gap-0'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'mt-1 w-full')}>Обмен успешно завершен</h2>
				<div className='mt-6 md:mt-4 w-full flex gap-2.5 overflow-y-auto scrollbar-1 pb-2.5'>
					{Array(7)
						.fill('')
						.map((_, index) => (
							<div
								key={index}
								className='rounded-md shrink-0 w-[110px] p-4 bg-[#282631] text-center'
							>
								<Image
									src='/images/skin-example-1.png'
									width={78}
									height={44}
									alt='skin'
									className='w-full'
								/>
								<div className='mt-4'>
									<div className='font-primary-med text-xs text-white'>M4A1</div>
									<div className='font-primary-med text-xs text-[#86858b]'>Зуб тигра</div>
								</div>
							</div>
						))}
				</div>
				<h3 className='mt-6 font-primary-bold text-sm text-center'>Вы подтвердили все обмены.</h3>
				<p className={clsx(cls_m.text_common, 'mt-2')}>
					Заблокированные для обмена предметы появятся на сайте, когда блокировка закончится.
				</p>
				<Button
					theme='primary'
					classNames={{ base: clsx(cls_m.btn, 'mt-7 px-5') }}
				>
					В инвентарь
				</Button>
			</AppModal>
		</>
	)
}
