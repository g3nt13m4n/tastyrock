'use client'

import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalTradeProcessProps {
	className?: string
}

export const ModalTradeProcess: FC<ModalTradeProcessProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Процесс обмена
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[620px] md:max-w-[370px]',
					body: 'pt-0 px-10 pb-8 md:px-5 md:pb-7 flex justify-center gap-0'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'mt-1 w-full')}>Процесс обмена</h2>
				<div className='mt-7 md:mt-4 grid grid-cols-2 md:grid-cols-1 gap-4'>
					<div>
						<div className='flex items-center gap-2.5'>
							<div className='shrink-0 rounded-md w-5 h-5 overflow-hidden'>
								<Image
									src='/images/avatar-1.png'
									width={20}
									height={20}
									alt='avatar'
									className='w-full h-full object-cover object-center'
								/>
							</div>
							<div className={cls_m.text_common}>Ваши предметы</div>
						</div>
						<div className='mt-2.5 rounded-md p-[13px] bg-bg-2'>
							<div className='w-full pb-[14px] overflow-x-auto scrollbar-1 grid grid-flow-col grid-rows-2 gap-[5px]'>
								{Array(14)
									.fill('')
									.map((_, index) => (
										<div
											key={index}
											className='rounded-md w-[57px] h-[57px] px-1.5 py-1 bg-secondary-1 flex items-center justify-center'
										>
											<Image
												src='/images/skin-knife-small-example.png'
												width={26}
												height={19}
												alt='skin'
												className='w-full max-h-full'
											/>
										</div>
									))}
							</div>
						</div>
					</div>
					<div>
						<div className='flex items-center gap-2.5'>
							<div className='shrink-0 rounded-md w-5 h-5 overflow-hidden'>
								<Image
									src='/images/avatar-2.png'
									width={20}
									height={20}
									alt='avatar'
									className='w-full h-full object-cover object-center'
								/>
							</div>
							<div className={cls_m.text_common}>Предметы Bot#98074</div>
						</div>
						<div className='mt-2.5 rounded-md p-[13px] bg-bg-2'>
							<div className='w-full pb-[14px] overflow-x-auto scrollbar-1 grid grid-flow-col grid-rows-2 gap-[5px]'>
								{Array(9)
									.fill('')
									.map((_, index) => (
										<div
											key={index}
											className='rounded-md w-[57px] h-[57px] px-1.5 py-1 bg-secondary-1 flex items-center justify-center'
										>
											<Image
												src='/images/skin-knife-small-example.png'
												width={26}
												height={19}
												alt='skin'
												className='w-full max-h-full'
											/>
										</div>
									))}
							</div>
						</div>
					</div>
				</div>

				<div className='mt-6 flex md:flex-col gap-3 items-center md:items-start'>
					<div>
						<p className={cls_m.text_common}>Trade Bot#98870</p>
						<p className={clsx(cls_m.text_common, '[&_b]:text-white')}>
							Регистрация: <b>05.17.2023</b>
						</p>
					</div>
					<div className='grow grid grid-cols-2 gap-4 md:gap-1.5'>
						<Button
							theme='secondary-2'
							classNames={{ base: clsx(cls_m.btn, 'px-3') }}
						>
							Принять в Steam
						</Button>
						<Button
							theme='primary'
							classNames={{ base: clsx(cls_m.btn, 'px-3') }}
						>
							Принять в браузере
						</Button>
					</div>
				</div>
			</AppModal>
		</>
	)
}
