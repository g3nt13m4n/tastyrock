'use client'

import { Divider } from '@heroui/react'
import clsx from 'clsx'
import Image from 'next/image'
import { FC, useState } from 'react'

import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalWelcomeProps {
	className?: string
}

export const ModalWelcome: FC<ModalWelcomeProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [value, setValue] = useState('')
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Добро пожаловать
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				closeButton={<></>}
				classNames={{
					base: 'my-[100px] max-w-[900px] md:max-w-[370px]',
					body: 'block p-0 md:text-center'
				}}
			>
				<Image
					src='/images/welcome-bg.png'
					width={928}
					height={544}
					alt='bg'
					className='absolute top-[-100px] right-[-189px] z-[2] w-[928px] lg:hidden'
				/>
				<div
					className={clsx(
						'relative z-[3] overflow-hidden',
						'after:absolute after:z-[1] after:top-0 after:left-0 after:w-[100px] after:h-[100px] after:bg-primary/90 after:rounded-full after:-translate-x-1/2 after:-translate-y-1/4 after:blur-[50px]',
						'md:after:hidden'
					)}
				>
					<div className='px-11 py-10 md:px-5 md:py-7'>
						<Image
							src='/logo.png'
							width={156}
							height={37}
							alt='logo'
							className='max-w-[156px] w-full md:mx-auto'
						/>
						<div className='max-w-[60%] lg:max-w-full'>
							<h2 className={clsx(cls_m.title_big, 'mt-10 md:mt-8 md:text-center')}>Добро пожаловать на TastyRock</h2>
							<p className={clsx(cls_m.text_common, 'mt-8')}>
								Мы любим животных и стараемся поддерживать тех из них, кому не посчастливилось иметь ласковых хозяев и
								тёплый кров.
							</p>
							<p className={clsx(cls_m.text_common, 'mt-4')}>
								Один из проверенных способов это сделать — помочь благотворительному фонду «Луч Добра».
							</p>
						</div>
						<div className='flex items-end gap-3 md:flex-col md:items-center'>
							<Input
								value={value}
								onChange={setValue}
								theme='theme-1'
								label={<p className={clsx(cls_m.text_common)}>Введите торговую ссылку Steam</p>}
								classNames={{
									base: clsx(cls_m.input, cls_m.theme_1, cls_m._big, 'mt-7 md:mt-5 grow'),
									inputWrapper: cls_m.input_wrapper,
									input: cls_m.input_input
								}}
							/>
							<Button
								theme='primary-outline-2'
								classNames={{ base: clsx(cls_m.btn, cls_m._big, 'shrink-0 px-4 uppercase') }}
							>
								Получить URL-адрес
							</Button>
						</div>
					</div>
					<div className='w-full px-11 py-5 md:px-5 flex items-center justify-between gap-4 bg-[#2C2A35] md:flex-col'>
						<div className='flex items-end justify-center gap-4 md:order-1 md:flex-col md:items-center'>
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
						<div className='shrink-0 flex items-center gap-3'>
							<Button
								theme='secondary-2'
								classNames={{ base: clsx(cls_m.btn, 'px-5 uppercase') }}
							>
								выйти
							</Button>
							<Button
								theme='primary'
								classNames={{ base: clsx(cls_m.btn, 'px-5 uppercase') }}
							>
								Сохранить
							</Button>
						</div>
					</div>
				</div>
			</AppModal>
		</>
	)
}
