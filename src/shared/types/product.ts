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

export interface IProductItem {
	id: number
	appId: number
	seller: {
		steamId64: string
		botId: number | null
		delivery: {
			speed: 'instant' | 'fast' | 'slow' | null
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
		quality?: string | null
		rarity: string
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
