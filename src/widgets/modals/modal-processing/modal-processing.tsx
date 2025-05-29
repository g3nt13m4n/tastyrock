'use client'

import { Spinner } from '@heroui/react'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'

import cls_m from '../modals.module.sass'

interface ModalProcessingProps {
	className?: string
}

export const ModalProcessing: FC<ModalProcessingProps> = ({ className }) => {
	const t = useTranslations()
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: cls_m.trigger }}
				onPress={() => setIsOpen(true)}
			>
				Обработка
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[428px]',
					body: 'min-h-[300px] flex items-center justify-center text-center gap-0'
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
				<h2 className='mt-5 font-primary-heavy text-2xl text-white'>{t('labels.processing')}</h2>
				<p className='mt-2.5 font-primary-med text-sm text-[#87868d]'>{t('labels.please_wait')}</p>
			</AppModal>
		</>
	)
}
