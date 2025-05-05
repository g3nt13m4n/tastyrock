import { Divider } from '@heroui/react'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import cls from './toolbar.module.sass'

interface ToolbarMobileProps {
	className?: string
	children: ReactNode
}

export const ToolbarMobileDivider: FC<{ className?: string }> = ({ className }) => (
	<Divider
		orientation='vertical'
		className={clsx(cls.mobile_divider, className)}
	/>
)

export const ToolbarMobile: FC<ToolbarMobileProps> = ({ className, children }) => {
	return <div className={clsx(cls.mobile_base, className)}>{children}</div>
}
