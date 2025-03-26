import clsx from 'clsx'
import { FC, ReactNode } from 'react'

import cls from './toolbar.module.sass'

interface ToolbarMobileProps {
	className?: string
	children: ReactNode
}

export const ToolbarMobile: FC<ToolbarMobileProps> = ({ className, children }) => {
	return <div className={clsx(cls.mobile_base, className)}>{children}</div>
}
