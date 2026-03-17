import IconEmail from '../assets/icon-email.svg'
import IconTelegram from '../assets/icon-telegram.svg'

import { AppRoutes } from '@/shared/const/pages'

export const contactsList = [
	{
		label: 'telegram',
		icon: IconTelegram,
		url: 'https://t.me/DIGITAL_1331'
	},
	{
		label: 'email',
		icon: IconEmail,
		url: 'mailto:support@1331.digital'
	}
]

export const navList = [
	{
		label: 'nav.store',
		url: AppRoutes.STORE
	},
	{
		label: 'nav.trade',
		url: AppRoutes.TRADE
	},
	{
		label: 'nav.sell',
		url: AppRoutes.SELL
	},
	{
		label: 'nav.personal_area',
		url: AppRoutes.PERSONAL
	},
	{
		label: 'nav.security',
		url: AppRoutes.SECURITY
	},
	{
		label: 'nav.history',
		url: AppRoutes.HISTORY
	},
	{
		label: 'nav.modals',
		url: AppRoutes.MODALS
	}
]
