import IconCart from '@/shared/assets/icons/icon-cart.svg'
import IconRefresh from '@/shared/assets/icons/icon-refresh.svg'

import { Mode, ModeType } from './types'

export const Modes: Record<ModeType, Mode> = {
	market: {
		label: 'M',
		theme: 'purple',
		icon: IconCart
	},
	trade: {
		label: 'T',
		theme: 'red',
		icon: IconRefresh
	}
}
