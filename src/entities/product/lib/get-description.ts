interface ProductDescription {
	isSouvenir?: boolean
	isStatTrak?: boolean
	quality?: string | null
	float?: number | null
}

interface DescriptionItem {
	name: string
	cn?: string
}

export const getDescription = ({ isSouvenir, isStatTrak, quality, float }: ProductDescription): DescriptionItem[] => [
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
