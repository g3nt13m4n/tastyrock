'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'
import { useIsDefaultFilters } from '@/entities/filters/model/use-is-default-filters'

import Button from '@/shared/ui/button/button'

import { ProductFiltersContent } from './product-filters-content'
import cls from './product-filters.module.sass'

interface ProductFiltersProps {
	className?: string
	filtersId: string
}

export const ProductFilters: FC<ProductFiltersProps> = ({ className, filtersId = '' }) => {
	const t = useTranslations()

	const resetFilters = useFilterStore(filtersId)(state => state.resetFilters)
	const isDefault = useIsDefaultFilters(filtersId)

	return (
		<div className={clsx(cls.base, className)}>
			<div className={clsx(cls.header, cls.box)}>
				<div className={cls.title}>{t('filters.title')}</div>
			</div>
			<ProductFiltersContent filtersId={filtersId} />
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
