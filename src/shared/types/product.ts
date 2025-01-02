export interface IProductSticker {
	name: string
	image: string
}

export interface IProductKeychain {
	name: string
	image: string
}

export interface IProductItem {
	id: string
	name: string
	previewUrl: string
	type: number
	quality: string | null
	rarity: string
	isSouvenir: boolean
	isStatTrak: boolean
	hasNameTag: boolean
	float: number
	pricing: {
		default: number
		priceBeforeDiscount: number
		extra: {
			stickers: number
			keychains: number
		}
		discount: number
		computed: number
	}
	collection: string | null
	phase: number | null
	stickers: IProductSticker | null
	keychains: IProductKeychain | null
	delivery: {
		speed: 'instant' | 'fast' | 'slow'
		medianTime: number | null
	}
	availableIn: number | null
}
