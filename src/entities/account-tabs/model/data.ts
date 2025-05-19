import IconHistory from '@/shared/assets/icons/icon-history.svg'
import IconSecurity from '@/shared/assets/icons/icon-security.svg'
import IconUser from '@/shared/assets/icons/icon-user.svg'
import { AppRoutes } from '@/shared/const/pages'

import { IAccountTab } from './types'

export const tabsList: IAccountTab[] = [
	{
		title: 'account.personal.title',
		shortTitle: 'account.personal.short_title',
		link: AppRoutes.PERSONAL,
		icon: IconUser
	},
	{
		title: 'account.history.title',
		shortTitle: 'account.history.short_title',
		link: AppRoutes.HISTORY,
		icon: IconHistory
	},
	{
		title: 'account.security.title',
		shortTitle: 'account.security.short_title',
		link: AppRoutes.SECURITY,
		icon: IconSecurity
	}
]
