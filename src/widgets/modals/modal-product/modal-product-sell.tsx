'use client'

import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'
import { FC, useState } from 'react'

import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconLightning from '@/shared/assets/icons/icon-lightning.svg'
import IconShare from '@/shared/assets/icons/icon-share.svg'
import IconStar from '@/shared/assets/icons/icon-star.svg'
import Button from '@/shared/ui/button/button'
import { Chip } from '@/shared/ui/chip/chip'
import { FavoriteButton } from '@/shared/ui/favorite-button/favorite-button'
import { FloatLine } from '@/shared/ui/float-line/float-line'
import { Input } from '@/shared/ui/input/input'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import { ModalProductImage } from './modal-image'
import cls from './modal-product.module.sass'

interface ModalProductSellProps {
	className?: string
}

export const ModalProductSell: FC<ModalProductSellProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [value, setValue] = useState('2590083.88')
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Продать скин
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[940px] 2md:max-w-[370px]',
					body: 'pt-3 px-10 pb-12 2md:pt-[1px] 2md:px-5 2md:pb-4'
				}}
			>
				<div className='grid grid-cols-2 grid-rows-[auto_1fr] gap-10 2md:grid-cols-1 2md:grid-rows-[auto] 2md:gap-5'>
					<div className='col-[2/3] row-[1/2] 2md:col-auto 2md:row-auto'>
						<h2 className='font-primary-bold text-[19px] text-white'>Case Hardened (Factory New)</h2>
						<p className={cls_m.text_common}>Karambit</p>
					</div>
					<div className='col-[1/2] row-[1/3] 2md:col-auto 2md:row-auto'>
						<div className='relative'>
							<ModalProductImage />
						</div>
						<div className='mt-7 2md:mt-4 flex flex-wrap gap-x-5 gap-y-2 font-primary-med text-[13px] text-[#928fa1] [&_a]:duration-200 hover:[&_a]:text-primary'>
							<Link href='#'>Скриншот › </Link>
							<Link href='#'>В игре ›</Link>
							<Link href='#'>3D осмотр ›</Link>
							<Link href='#'> Скриншот из игры ›</Link>
						</div>
						<div className='mt-6 flex flex-wrap gap-x-4 gap-y-2'>
							<Image
								src='/images/sticker-1.png'
								width={47}
								height={44}
								alt='attach'
								className={cls.attach}
							/>
							<Image
								src='/images/sticker-1.png'
								width={47}
								height={44}
								alt='attach'
								className={cls.attach}
							/>
							<Image
								src='/images/sticker-2.png'
								width={47}
								height={44}
								alt='attach'
								className={cls.attach}
							/>
						</div>
					</div>
					<div className='col-[2/3] row-[2/3] 2md:col-auto 2md:row-auto'>
						<Chip
							theme='purple'
							classNames={{ base: cls.tag, content: cls.tag_content }}
							startContent={<b>$</b>}
						>
							Редкие стикеры
						</Chip>
						<div className='mt-4 grid grid-cols-1 gap-2'>
							<div className={cls.box}>
								<div className={cls.box_item}>
									<div className={cls.box_item_label}>Редкость</div>
									<div className='text-[#ff395a]'>Тайное</div>
								</div>
								<div className={cls.box_item}>
									<div className={cls.box_item_label}>Паттерн</div>
									<div className='text-white'>4 / Rank 1</div>
								</div>
							</div>
							<div className={cls.box}>
								<FloatLine value={0.234235} />
								<div className={cls.box_item}>
									<div className={cls.box_item_label}>Float</div>
									<div className='text-white'>0.234235</div>
								</div>
							</div>
							<div className={cls.box}>
								<div className={cls.box_item}>
									<div className={cls.box_item_label}>Редкий паттерн</div>
									<div className='text-primary'>+ $ 2 385 144.46</div>
								</div>
								<div className={cls.box_item}>
									<div>
										<div className={cls.box_item_label}>Рекумендуемая цена</div>
										<div className={cls_m.text_small}>Рекомендуемая цена на основе цен TastyRock</div>
									</div>
									<div className={clsx('text-white shrink-0')}>$ 2 590 083.88</div>
								</div>
								<div className={cls.box_item}>
									<div>
										<div className={cls.box_item_label}>Наименьшая цена</div>
										<div className={cls_m.text_small}>Минимальная цена таких предметов на маркете на данный момент</div>
									</div>
									<div className={clsx('text-white shrink-0')}>$ 2 590 083.88</div>
								</div>
								<div>
									<div className='mt-5 grid grid-cols-2 gap-3'>
										<Input
											type='number'
											value={value}
											onChange={setValue}
											theme='theme-1'
											label={<div className={cls_m.text_small}>Цена продажи</div>}
											classNames={{
												base: clsx(cls_m.input, cls_m.theme_1),
												inputWrapper: cls_m.input_wrapper,
												input: cls_m.input_input
											}}
											startContent={<div className='font-primary-bold'>$</div>}
										/>
										<Input
											type='number'
											value={(Number(value) + Number(value) * 0.1).toString()}
											onChange={() => {}}
											isReadOnly
											theme='theme-1'
											label={<div className={cls_m.text_small}>Зачислится на баланс</div>}
											classNames={{
												base: clsx(cls_m.input, cls_m.theme_1),
												inputWrapper: cls_m.input_wrapper,
												input: cls_m.input_input
											}}
											startContent={<div className='font-primary-bold'>$</div>}
										/>
									</div>
									<div className={clsx(cls_m.text_small, 'mt-3 [&_b]:text-white')}>
										Комиссия: <b>10%</b>
									</div>
								</div>
								<div className='mt-7 grid grid-cols-1 gap-2'>
									<Button
										theme='primary'
										classNames={{ base: clsx(cls_m.btn, cls_m._big, 'w-full px-4 uppercase') }}
									>
										Добавить список на продажу
									</Button>
									<Button
										theme='danger-1-outlined'
										classNames={{ base: clsx(cls_m.btn, cls_m._big, 'w-full px-4 uppercase') }}
									>
										снять с продажи
									</Button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</AppModal>
		</>
	)
}
