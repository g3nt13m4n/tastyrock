'use client'

import { Accordion, AccordionItem } from '@heroui/react'
import clsx from 'clsx'
import { FC, useState } from 'react'

import IconAngleDown from '@/shared/assets/icons/icon-angle-down.svg'
import Button from '@/shared/ui/button/button'
import { AppModal } from '@/shared/ui/modal/modal'
import cls_m from '@/shared/ui/modal/modal.module.sass'

import { dataCollectionList } from './data'

interface ModalConsentDataCollectionProps {
	className?: string
}

export const ModalConsentDataCollection: FC<ModalConsentDataCollectionProps> = ({ className }) => {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<Button
				theme='primary'
				classNames={{ base: 'rounded-md h-10 px-3 text-base' }}
				onPress={() => setIsOpen(true)}
			>
				Согласие на сбор данных
			</Button>
			<AppModal
				isOpen={isOpen}
				onOpenChange={setIsOpen}
				classNames={{
					base: 'max-w-[550px]',
					body: 'pt-0 px-10 pb-10 md:px-4 md:pb-4 flex items-center justify-center gap-0'
				}}
			>
				<h2 className={clsx(cls_m.title_common, 'mt-1 w-full')}>Необходимо ваше согласие</h2>
				<div className='[&_a]:text-primary'>
					<p className={clsx(cls_m.text_common, 'mt-6')}>
						И нет сомнений, что реплицированные с зарубежных источников исследования подвергнуты целой серии
						независимых.
					</p>
					<p className={clsx(cls_m.text_common, 'mt-6')}>
						И нет сомнений, что сторонники тоталитаризма в науке описаны максимально подробно. А ещё сторонники
						тоталитаризма набирают популярность среди определенных слоев населения, должны быть представлены в
						исключительно положительном.
					</p>
					<p className={clsx(cls_m.text_common, 'mt-6')}>
						Наше дело не так однозначно, как может показаться: разбавленное долей эмпатии, рациональное мышление требует
						от нас анализа Для современного мира внедрение современных методик требует распределения{' '}
						<a href='#'>Политикой конфеденциальности</a>
					</p>
					<p className={clsx(cls_m.text_common, 'mt-6')}>
						Предварительные выводы неутешительны: существующая теория шанса для стандартных подходов.
					</p>
				</div>
				<h2 className={clsx(cls_m.title_common, 'mt-6 w-full')}>Мы будем собирать эти данные:</h2>
				<Accordion
					className={clsx(cls_m.accordion, 'mt-5 md:mt-4')}
					showDivider={false}
				>
					{dataCollectionList.map(item => (
						<AccordionItem
							key={item.id}
							indicator={<IconAngleDown />}
							classNames={{
								base: cls_m.accordion_item,
								trigger: cls_m.accordion_trigger,
								title: cls_m.accordion_title,
								content: cls_m.accordion_content,
								indicator: cls_m.accordion_indicator
							}}
							title={item.title}
						>
							{item.content}
						</AccordionItem>
					))}
				</Accordion>
				<div className='mt-8 md:mt-4 w-full grid grid-cols-2 gap-5 md:gap-4'>
					<Button
						theme='secondary-1'
						classNames={{ base: clsx(cls_m.btn, 'px-4 uppercase') }}
					>
						Отказываюсь
					</Button>
					<Button
						theme='primary'
						classNames={{ base: clsx(cls_m.btn, 'px-4 uppercase') }}
					>
						Принимаю
					</Button>
				</div>
			</AppModal>
		</>
	)
}
