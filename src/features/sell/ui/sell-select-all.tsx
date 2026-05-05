'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconCheckDouble from '@/shared/assets/icons/icon-check-double.svg'
import IconCheck from '@/shared/assets/icons/icon-check.svg'
import { ClassnamesConfig } from '@/shared/types/utility'
import Button from '@/shared/ui/button/button'
import { Media } from '@/shared/ui/media/media'
import { Tooltip } from '@/shared/ui/tooltip/tooltip'

import cls from './sell.module.sass'

type ClassnamesKey = 'tooltip_base' | 'tooltip_content' | 'btn_base' | 'btn_icon' | 'btn_text'

interface SellSelectAllProps {
	classNames?: ClassnamesConfig<ClassnamesKey>
}

export const SellSelectAll: FC<SellSelectAllProps> = ({ classNames }) => {
	const t = useTranslations()
	const [selected, setSelected] = useState(false)

	return (
		<Tooltip
			theme='theme-1'
			placement='top'
			// isDisabled={breakpoints.xl || (breakpoints.xl && !breakpoints.lg) || !breakpoints.lg}
			classNames={{
				base: clsx(cls.tag_popover, classNames?.tooltip_base),
				content: clsx(cls.tag_popover_content, classNames?.tooltip_content)
			}}
			content={t('filters.sell.select_all')}
		>
			<Button
				theme={selected ? 'primary' : 'secondary-3'}
				onPress={() => setSelected(!selected)}
				classNames={{
					base: clsx(cls.btn_all, selected && cls._selected, classNames?.btn_base)
				}}
			>
				<Media greaterThanOrEqual='xl'>
					<IconCheckDouble className={clsx(cls.btn_all_icon, classNames?.btn_icon)} />
				</Media>
				<Media lessThan='xl'>
					<IconCheck className={clsx(cls.btn_all_icon, classNames?.btn_icon)} />
				</Media>
				<span className={clsx(cls.btn_all_text, classNames?.btn_text)}>{t('filters.sell.select_all')}</span>
			</Button>
		</Tooltip>
	)
}
