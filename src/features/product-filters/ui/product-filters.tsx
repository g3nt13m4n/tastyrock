'use client'

import { filtersConfig } from '../model/config'
import { Accordion, AccordionItem } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'
import { useIsDefaultFilters } from '@/entities/filters/model/use-is-default-filters'

import IconTriangleDown from '@/shared/assets/icons/icon-triangle-down.svg'
import Button from '@/shared/ui/button/button'

import cls from './product-filters.module.sass'

interface ProductFiltersProps {
	className?: string
}

export const ProductFilters: FC<ProductFiltersProps> = ({ className }) => {
	const t = useTranslations()

	const resetFilters = useFilterStore(state => state.resetFilters)
	const isDefault = useIsDefaultFilters()

	return (
		<div className={clsx(cls.base, 'overflow-y-auto', className)}>
			<div className={clsx(cls.header, cls.box)}>
				<div className={cls.title}>{t('filters.title')}</div>
			</div>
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
				{filtersConfig.map(item => (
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
			<div className={clsx(cls.footer, cls.box)}>
				<Button
					theme='secondary-3'
					contentTheme='danger-1'
					classNames={{
						base: [cls.btn, 'w-full']
					}}
					isDisabled={isDefault}
					onPress={resetFilters}
				>
					{t('filters.reset.short')}
				</Button>
			</div>
		</div>
	)
}
