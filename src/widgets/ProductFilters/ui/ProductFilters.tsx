import { Accordion, AccordionItem } from '@nextui-org/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'

import cls from './ProductFilters.module.sass'

interface ProductFiltersProps {
	className?: string
}

export const ProductFilters: FC<ProductFiltersProps> = ({ className }) => {
	const t = useTranslations()
	return (
		<div className={clsx(cls.base, 'overflow-y-auto', className)}>
			<div className={clsx(cls.header, cls.box)}>
				<div className={cls.title}>{t('filters.title')}</div>
			</div>
			<Accordion
				selectionMode='multiple'
				defaultExpandedKeys={['price']}
				disableAnimation
				className={clsx(cls.acrd, 'scrollbar-3')}
				itemClasses={{
					title: cls.title,
					base: cls.box,
					trigger: cls.acrd_trigger,
					indicator: cls.acrd_indicator,
					content: cls.acrd_conten
				}}
			>
				<AccordionItem
					indicator={<IconTriangleDown />}
					key='price'
					aria-label={t('filters.price')}
					title={t('filters.price')}
				>
					Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit, reprehenderit.
				</AccordionItem>
			</Accordion>
		</div>
	)
}
