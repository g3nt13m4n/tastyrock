import { FC, SVGProps } from 'react'

import IconMastercard from '@/shared/assets/icons/icon-mastercard.svg'
import IconStripe from '@/shared/assets/icons/icon-stripe.svg'
import IconVisa from '@/shared/assets/icons/icon-visa.svg'

interface PayItem {
	name: string
	icon: FC<SVGProps<SVGSVGElement>>
}

export const payItems: PayItem[] = [
	{
		name: 'Mastercard',
		icon: IconMastercard
	},
	{
		name: 'Visa',
		icon: IconVisa
	},
	{
		name: 'Stripe',
		icon: IconStripe
	}
]
