import { ReactNode } from 'react'

import { QualityType, RarityType, RarityValue } from '@/shared/types/product'

type Price = [number | string, number | string]
export type FilterRarityType = Exclude<
	RarityType,
	'Base Grade' | 'High Grade' | 'Remarkable' | 'Exotic' | 'Extraordinary'
>

export interface IState {
	price: Price
	withDiscount: boolean
	quality: QualityType[]
	rarity: FilterRarityType[]
	type: string[]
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
	setPrice: (price: Price) => void
	setWithDiscount: (withDiscount: boolean) => void
	setQuality: (quality: QualityType[]) => void
	setRarity: (rarity: FilterRarityType[]) => void
	setType: (type: string[]) => void
	setFloat: (float: [number, number]) => void
	setIsStatTrak: (isStatTrak: boolean) => void
	setIsSouvenir: (isSouvenir: boolean) => void
	setHasStickers: (hasStickers: boolean) => void
	setHasCharms: (hasCharms: boolean) => void
	setCollections: (collections: string[]) => void
	setPhase: (phase: string[]) => void
	setCapsule: (capsule: string[]) => void
}

export interface IFilterConfig {
	key: string
	titleKey: string
	component: ReactNode
}

export interface IRarityConfig {
	key: RarityValue
	value: FilterRarityType
}

export interface ITypeConfig {
	key: string
	value: string
	isMultiple?: boolean
}
