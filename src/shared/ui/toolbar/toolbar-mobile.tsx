import { Divider } from '@heroui/react'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import cls from './toolbar.module.sass'

interface ToolbarMobileProps {
	className?: string
	children: ReactNode
}

export const ToolbarMobileDivider: FC = ({ className }: { className?: string }) => (
	<Divider
		orientation='vertical'
		className={clsx(cls.mobile_divider, className)}
	></Divider>
)

export const ToolbarMobile: FC<ToolbarMobileProps> = ({ className, children }) => {
	return <div className={clsx(cls.mobile_base, className)}>{children}</div>
}
