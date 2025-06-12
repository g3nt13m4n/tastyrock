'use client'

import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'

import cls_m from '@/shared/ui/modal/modal.module.sass'

import cls from './modal-two-factor.module.sass'

interface ModalTwoFactorAppProps {
	className?: string
}

export const ModalTwoFactorApp: FC<ModalTwoFactorAppProps> = ({ className }) => {
	return (
		<div className={clsx(className)}>
			<h3 className={cls.subtitle}>
				<b>2.</b> Установите мобильное приложение «Authenticator»
			</h3>
			<p className={clsx(cls_m.text_common, 'mt-7 md:mt-4')}>
				Пожалуйста, введите проверочный код ниже каждый раз, когда вы входите в учетную запись, вы будете получать
				проверочный код в мобильном <span className='text-white'>приложении Google authenticator</span> .
			</p>
			<div className={'mt-8 md:mt-5 font-primary-bold text-base md:text-sm text-white'}>
				Скачать мобильное приложение Google authenticator
			</div>
			<div className='mt-5 mx-auto inline-flex flex-wrap items-center gap-x-4 gap-y-2'>
				<Link href='#'>
					<Image
						src='/images/download-app-store.png'
						width={141}
						height={48}
						alt='app store'
						className='max-w-[141px] w-full'
					/>
				</Link>
				<Link href='#'>
					<Image
						src='/images/download-google-play.png'
						width={141}
						height={48}
						alt='google play'
						className='max-w-[141px] w-full'
					/>
				</Link>
			</div>
		</div>
	)
}
