import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconCheckDouble from '@/shared/assets/icons/icon-check-double.svg'
import IconCheck from '@/shared/assets/icons/icon-check.svg'
import { useAppResponsive } from '@/shared/lib/use-responsive'
import Button from '@/shared/ui/button/button'
import { Tooltip } from '@/shared/ui/tooltip/tooltip'

import cls from './sell.module.sass'

interface SellSelectAllProps {
	className?: string
}

export const SellSelectAll: FC<SellSelectAllProps> = ({ className }) => {
	const t = useTranslations()
	const [selected, setSelected] = useState(false)
	const breakpoints = useAppResponsive()
	return (
		<Tooltip
			theme='theme-1'
			placement='top'
			isDisabled={breakpoints.xl}
			classNames={{
				base: cls.tag_popover,
				content: cls.popover_content
			}}
			content={t('filters.sell.select_all')}
		>
			<Button
				theme={selected ? 'primary' : 'secondary-3'}
				onPress={() => setSelected(!selected)}
				classNames={{
					base: clsx(cls.btn_all, selected && cls._selected, className)
				}}
			>
				{breakpoints.xl ? <IconCheck className={cls.btn_all_icon} /> : <IconCheckDouble className={cls.btn_all_icon} />}
				{breakpoints.xl && <span className={cls.btn_all_text}>{t('filters.sell.select_all')}</span>}
			</Button>
		</Tooltip>
	)
}
