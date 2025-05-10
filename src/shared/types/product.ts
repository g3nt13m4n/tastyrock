interface IQuality {
	short: string
	full: string
}

export type QualityType = 'fn' | 'mw' | 'ft' | 'ww' | 'bs'
export type RarityType =
	| 'Consumer Grade'
	| 'Base Grade'
	| 'Industrial Grade'
	| 'Mil-Spec Grade'
	| 'High Grade'
	| 'Restricted'
	| 'Remarkable'
	| 'Classified'
	| 'Exotic'
	| 'Covert'
	| 'Extraordinary'

export type RarityValue = 'common' | 'uncommon' | 'rare' | 'mythical' | 'legendary' | 'ancient'

export type ProductDeliverySpeed = 'instant' | 'fast' | 'slow' | null

export const quality: Record<QualityType, IQuality> = {
	fn: {
		short: 'fn',
		full: 'Factory New'
	},
	mw: {
		short: 'mw',
		full: 'Minimal Wear'
	},
	ft: {
		short: 'ft',
		full: 'Field-Tested'
	},
	ww: {
		short: 'ww',
		full: 'Well-Worn'
	},
	bs: {
		short: 'bs',
		full: 'Battle-Scarred'
	}
}

export const rarity: Record<RarityType, RarityValue> = {
	'Consumer Grade': 'common',
	'Base Grade': 'common',
	'Industrial Grade': 'uncommon',
	'Mil-Spec Grade': 'rare',
	'High Grade': 'rare',
	Restricted: 'mythical',
	Remarkable: 'mythical',
	Classified: 'legendary',
	Exotic: 'legendary',
	Covert: 'ancient',
	Extraordinary: 'ancient'
}

export interface IProductSticker {
	collection: {
		name: string | null
	}
	name: string
	image: string
	wiki?: string | null
	wear: number | null
	pricing: {
		default: number
		rarity: number | string | null
	}
}

export interface IProductKeychain {
	name: string
	image: string
	wiki?: string | null
	pricing: {
		default: number
		rarity: number | string | null
	}
	keychainPattern: number
}

export interface ProductDto {
	id: number
	appId: number
	seller: {
		steamId64: string
		botId: number | null
		delivery: {
			speed: ProductDeliverySpeed
			medianTime: number | null
			successRate: number | null
		}
	}
	asset: {
		id: number
		names: {
			short: string | null
			full: string | null
			identifier: number | null
		}
		images: {
			screenshot?: string | null
			steam: string | null
			preview?: string | null
		}
		isReserved?: boolean
		isOverstock?: boolean
		isSouvenir: boolean
		isStatTrak: boolean
		quality?: QualityType | string | null
		rarity: RarityType | string
		pattern: number | null
		type: number | null
		caseName?: string
		color?: number | null
		collection: {
			name: string | null
			image: string | null
		}
		float: number | null
		inspect: string | number | null
		rank?: string | null
		backSide?: number
		playSide?: number
		fade?: number
		blue?: number
		keychainPattern?: number
	}
	stickers: (IProductSticker | null)[] | null
	keychains: IProductKeychain[] | null
	pricing: {
		default: number
		priceBeforeDiscount: number
		extra?: {
			stickers?: number
			keychains?: number
			pattern?: number
			float?: number
		} | null
		discount: number
		computed: number
		basePrice: number
		priceCoefficient: number
	}
	links: {
		'3d'?: string | null
	}
}
