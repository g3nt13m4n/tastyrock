import { FC, SVGProps } from 'react'

import { AppRoutes } from '@/shared/const/pages'

type NavItemType = 'link' | 'modal'

export interface IProfileNavItem {
	type: NavItemType
	src: AppRoutes | string
	label: string
	icon: FC<SVGProps<SVGSVGElement>>
}
