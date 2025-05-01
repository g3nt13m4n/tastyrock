import { DetailsProps } from '@/shared/ui/product-card/product-card'

interface ProductDescription {
	isSouvenir?: boolean
	isStatTrak?: boolean
	quality?: string | null
	float?: number | null
}

export const getDetails = ({ isSouvenir, isStatTrak, quality, float }: ProductDescription): DetailsProps[] => [
	{
		name: isSouvenir ? 'Sv' : '',
		cn: '_souvenir'
	},
	{
		name: isStatTrak ? 'ST' : '',
		cn: '_stattrak'
	},
	{
		name: quality || '',
		cn: '_quality'
	},
	{
		name: float?.toFixed(4) || ''
	}
]
