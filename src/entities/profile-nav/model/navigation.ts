import IconArrowUpCircle from '@/shared/assets/icons/icon-arrow-up-circle.svg'
import IconBot from '@/shared/assets/icons/icon-bot.svg'
import IconBrushes from '@/shared/assets/icons/icon-brushes.svg'
import IconCheck from '@/shared/assets/icons/icon-check-circle.svg'
import IconLogout from '@/shared/assets/icons/icon-logout.svg'
import IconUser from '@/shared/assets/icons/icon-user.svg'
import { AppRoutes } from '@/shared/const/pages'

import { IProfileNavItem } from './types'

export const profileNavList: IProfileNavItem[] = [
	{
		type: 'link',
		src: AppRoutes.PERSONAL,
		label: 'nav.profile',
		icon: IconUser
	},
	{
		type: 'modal',
		src: 'visual-settings',
		label: 'modals.visual_settings',
		icon: IconBrushes
	},
	{
		type: 'modal',
		src: 'item-status',
		label: 'modals.item_status',
		icon: IconCheck
	},
	{
		type: 'modal',
		src: 'withdrawal',
		label: 'modals.withdrawal',
		icon: IconArrowUpCircle
	},
	{
		type: 'modal',
		src: 'trade-bots',
		label: 'modals.trade_bots',
		icon: IconBot
	},
	{
		type: 'link',
		src: '/logout',
		label: 'nav.logout',
		icon: IconLogout
	}
]
