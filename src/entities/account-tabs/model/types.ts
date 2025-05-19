import { FC, SVGProps } from 'react'

import { AppRoutes } from '@/shared/const/pages'

export interface IAccountTab {
	title: string
	shortTitle: string
	link: AppRoutes
	icon: FC<SVGProps<SVGSVGElement>>
}
