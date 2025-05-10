import { getFiltersConfig } from '../model/config'
import { Accordion, AccordionItem } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'

import cls from './product-filters.module.sass'

interface ProductFiltersContentProps {
	filtersId: string
	className?: string
}

export const ProductFiltersContent: FC<ProductFiltersContentProps> = ({ className, filtersId = '' }) => {
	const t = useTranslations()
	return (
		<Accordion
			selectionMode='multiple'
			defaultExpandedKeys={['price']}
			disableAnimation
			className={clsx(cls.acrd, 'scrollbar-3 overscroll-none')}
			itemClasses={{
				title: cls.title,
				base: cls.box,
				trigger: cls.acrd_trigger,
				indicator: cls.acrd_indicator
			}}
		>
			{getFiltersConfig(filtersId).map(item => (
				<AccordionItem
					classNames={{
						content: [cls.acrd_content, item?.isOverflow && [cls.acrd_content_overflow, 'scrollbar-2']]
					}}
					indicator={<IconTriangleDown />}
					key={item.key}
					aria-label={t(item.titleKey)}
					title={t(item.titleKey)}
				>
					{item.component}
				</AccordionItem>
			))}
		</Accordion>
	)
}
