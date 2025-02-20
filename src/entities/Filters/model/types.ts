import { ProductDeliverySpeed, QualityType, RarityType } from '@/shared/types/product'

export type FilterPriceType = [number | string, number | string]
export type FilterRarityType = Exclude<
	RarityType,
	'Base Grade' | 'High Grade' | 'Remarkable' | 'Exotic' | 'Extraordinary'
>

export type SubtypeParameter = 'title' | 'type'
export type Subtype = Record<string, { value: string[]; parameter?: SubtypeParameter }>

export type DeliverySpeedType = Exclude<ProductDeliverySpeed, null>

export interface IState {
	price: FilterPriceType
	withDiscount: boolean
	quality: QualityType[]
	rarity: FilterRarityType[]
	types: string[]
	subtypes: Subtype
	float: [number, number]
	isStatTrak: boolean
	isSouvenir: boolean
	hasStickers: boolean
	hasCharms: boolean
	collections: string[]
	phase: string[]
	capsule: string[]
	deliverySpeed: DeliverySpeedType[]
}

export interface IActions {
	setPrice: (price: FilterPriceType) => void
	setWithDiscount: (withDiscount: boolean) => void
	setQuality: (quality: QualityType[]) => void
	setRarity: (rarity: FilterRarityType[]) => void
	setTypes: (types: string[]) => void
	setSubtypes: (subtypes: string[], type: string, parameter?: SubtypeParameter) => void
	setFloat: (float: [number, number]) => void
	setIsStatTrak: (isStatTrak: boolean) => void
	setIsSouvenir: (isSouvenir: boolean) => void
	setHasStickers: (hasStickers: boolean) => void
	setHasCharms: (hasCharms: boolean) => void
	setCollections: (collections: string[]) => void
	setPhase: (phase: string[]) => void
	setCapsule: (capsule: string[]) => void
	setDeliverySpeed: (deliverySpeed: DeliverySpeedType[]) => void
	resetFilters: () => void
}

export type Selector<T = IState> = (state: T) => Partial<T>
