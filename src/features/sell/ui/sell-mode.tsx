import { sellMode } from '../model/data'
import { RadioGroup } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { ClassnamesConfig } from '@/shared/types/utility'
import { AppRadio } from '@/shared/ui/radio/radio'

import cls from './sell.module.sass'

type ClassnamesKeys = 'base' | 'wrapper' | 'radio' | 'radio_inner' | 'radio_icon' | 'radio_label'

interface SellModeProps {
	className?: string
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const SellMode: FC<SellModeProps> = ({ classNames }) => {
	const t = useTranslations()
	return (
		<RadioGroup
			defaultValue='default'
			name='sell-mode'
			classNames={{
				base: classNames?.base,
				wrapper: clsx(cls.tab)
			}}
		>
			{sellMode.map(item => (
				<AppRadio
					theme='tab'
					key={item.value}
					value={item.value}
					classNames={{
						base: clsx(cls.radio, classNames?.radio),
						label: clsx(cls.radio_inner, classNames?.radio_inner)
					}}
				>
					{item.icon && <item.icon className={clsx(cls.radio_icon, classNames?.radio_icon)} />}
					<span className={clsx(cls.radio_label, classNames?.radio_label)}>{t(item.label)}</span>
				</AppRadio>
			))}
		</RadioGroup>
	)
}
