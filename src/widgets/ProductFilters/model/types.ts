import { ReactNode } from 'react'

import { QualityType, RarityType } from '@/shared/types/product'

type FilterRarity = Exclude<RarityType, 'Base Grade' | 'High Grade' | 'Remarkable' | 'Exotic' | 'Extraordinary'>
type Price = [number | string, number | string]

export interface IState {
	price: Price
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
	setPrice: (price: Price) => void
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

export interface IFilterConfig {
	key: string
	titleKey: string
	component: ReactNode
}

export type IFilterQuality<K extends string> = {
	[key in K]?: QualityType
}
