'use client'

import { Snippet } from '@heroui/react'
import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'

import { Media } from '@/shared/ui/media/media'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import cls from './modal-two-factor.module.sass'

interface ModalTwoFactorActivationProps {
	className?: string
}

export const ModalTwoFactorActivation: FC<ModalTwoFactorActivationProps> = ({ className }) => {
	return (
		<div className={clsx(className)}>
			<Media greaterThanOrEqual='md'>
				<h3 className={cls.subtitle}>
					<b>2.</b> Отсканируйте QR-код или введите его вручную
				</h3>
			</Media>
			<Media lessThan='md'>
				<h3 className={cls.subtitle}>
					<b>2.</b> Введите секретный код и сохраните его
				</h3>
			</Media>
			<div className='mt-10 md:mt-5 grid md:block grid-cols-[auto_1fr] gap-8'>
				<Media greaterThanOrEqual='md'>
					<div className='rounded-md w-[188px] h-[188px] bg-[#292731] p-2'>
						<Image
							src='/images/qrcode-example.png'
							width={174}
							height={174}
							alt='qrcode'
							className='rounded-md w-full h-full'
						/>
					</div>
				</Media>
				<div className='text-left md:text-center'>
					<Media greaterThanOrEqual='md'>
						<h4 className='font-primary-bold text-sm text-white'>‹ Отсканируйте QR-код</h4>
						<p className={clsx(cls_m.text_common, 'mt-2')}>
							Откройте программу аутентификации, нажмите на значок &quot;+&quot; и отсканируйте QR-код с помощью
							телефона или планшета.
						</p>
					</Media>
					<div className='mt-7 md:mt-0'>
						<h4 className='font-primary-bold text-sm text-white'>Ручной ввод секретного ключа</h4>
						<p className={clsx(cls_m.text_common, 'mt-2')}>
							Сохраните секретный код. Он может вам понадобиться, если вы поменяли или потеряли свой телефон.
						</p>
						<Snippet
							codeString='MVCU4Y2CNVRWC4CPPM7D4IKNLZIUGY2B'
							disableTooltip
							symbol=''
							classNames={{
								base: 'mt-4 p-0 bg-transparent',
								copyIcon: cls.snippet_icon,
								pre: 'font-primary-heavy text-[14px] md:text-xs text-white break-all whitespace-normal',
								copyButton: 'text-[#6D6B79]',
								checkIcon: cls.snippet_icon
							}}
						>
							MVCU4Y2CNVRWC4CPPM7D4IKNLZIUGY2B
						</Snippet>
					</div>
				</div>
			</div>
		</div>
	)
}
