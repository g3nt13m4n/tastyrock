'use client'

import clsx from 'clsx'
import { FC, useState } from 'react'

import { Steps } from '@/entities/steps/ui/steps'

import IconCheck from '@/shared/assets/icons/icon-check-circle-2.svg'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

interface ModalProductAddedToListProps {
	className?: string
}

export const ModalProductAddedToList: FC<ModalProductAddedToListProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Товар добавлен в лист
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[550px]',
					body: 'pt-4 px-[60px] pb-[60px] md:px-4 md:pb-8 flex items-center justify-center text-center gap-0'
				}}
			>
				<IconCheck className={clsx(cls_m.icon_check, 'shrink-0 max-w-[134px] w-full aspect-square')} />
				<h2 className={clsx(cls_m.title_common, 'mt-10 md:mt-6')}>Товар успешно был добавлен в список</h2>
				<p className={clsx(cls_m.text_common, 'mt-7 md:mt-4')}>
					Для современного мира внедрение современных методик требует от нас анализа распределения внутренних резервов и
					ресурсов выводы неутешительны
				</p>
				<Steps
					items={[
						{ id: '1', status: 'done', content: 'Выставить товар на продажу' },
						{ id: '2', status: 'current', content: 'Дождитесь покупателя' }
					]}
					className='mt-10 md:mt-7'
				/>
				<Button
					theme='primary'
					classNames={{ base: clsx(cls_m.btn, 'mt-10 md:mt-4 w-full px-3 uppercase') }}
				>
					Спасибо, буду ждать
				</Button>
			</AppModal>
		</>
	)
}
