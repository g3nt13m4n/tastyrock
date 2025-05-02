import { sellMode } from '../model/data'
import { useSellStore } from '../model/store'
import { SellModeType } from '../model/types'
import { RadioGroup } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

import { useAppResponsive } from '@/shared/lib/use-responsive'
import { ClassnamesConfig } from '@/shared/types/utility'
import { AppRadio } from '@/shared/ui/radio/radio'
import { Tooltip } from '@/shared/ui/tooltip/tooltip'

import cls from './sell.module.sass'

type ClassnamesKeys = 'base' | 'wrapper' | 'radio' | 'radio_inner' | 'radio_icon' | 'radio_label'

interface SellModeProps {
	className?: string
	classNames?: ClassnamesConfig<ClassnamesKeys>
}

export const SellMode: FC<SellModeProps> = ({ classNames }) => {
	const t = useTranslations()
	const breakpoints = useAppResponsive()
	const [mode, setMode] = useSellStore(state => [state.mode, state.setMode])
	return (
		<RadioGroup
			value={mode}
			onValueChange={v => setMode(v as SellModeType)}
			name='sell-mode'
			classNames={{
				base: classNames?.base,
				wrapper: clsx(cls.tab)
			}}
		>
			{sellMode.map(item => (
				<Tooltip
					key={item.value}
					theme='theme-1'
					placement='top'
					isDisabled={breakpoints['3xl']}
					classNames={{
						base: cls.tag_popover,
						content: cls.popover_content
					}}
					content={t(item.label)}
				>
					<AppRadio
						theme='tab'
						value={item.value}
						classNames={{
							base: clsx(cls.radio, classNames?.radio),
							label: clsx(cls.radio_inner, classNames?.radio_inner)
						}}
					>
						{item.icon && <item.icon className={clsx(cls.radio_icon, classNames?.radio_icon)} />}
						<span className={clsx(cls.radio_label, classNames?.radio_label)}>{t(item.label)}</span>
					</AppRadio>
				</Tooltip>
			))}
		</RadioGroup>
	)
}
