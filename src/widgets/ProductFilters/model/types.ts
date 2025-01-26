import { QualityType, RarityType } from '@/shared/types/product'

type FilterRarity = Exclude<RarityType, 'Base Grade' | 'High Grade' | 'Remarkable' | 'Exotic' | 'Extraordinary'>

export interface IState {
	price: [number, number]
	withDiscount: boolean
	quality: QualityType[]
	rarity: FilterRarity[]
	type: number[]
	float: [number, number]
	isStatTrak: boolean
	isSouvenir: boolean
	hasStickers: boolean
	hasCharms: boolean
	collections: string[]
	phase: string[]
	capsule: string[]
}

export interface IActions {
	setPrice: (price: [number, number]) => void
	setWithDiscount: (withDiscount: boolean) => void
	setQuality: (quality: QualityType[]) => void
	setRarity: (rarity: FilterRarity[]) => void
	setType: (type: number[]) => void
	setFloat: (float: [number, number]) => void
	setIsStatTrak: (isStatTrak: boolean) => void
	setIsSouvenir: (isSouvenir: boolean) => void
	setHasStickers: (hasStickers: boolean) => void
	setHasCharms: (hasCharms: boolean) => void
	setCollections: (collections: string[]) => void
	setPhase: (phase: string[]) => void
	setCapsule: (capsule: string[]) => void
}
