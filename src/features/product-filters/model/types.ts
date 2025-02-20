import { ReactNode } from 'react'

import { DeliverySpeedType, FilterRarityType, SubtypeParameter } from '@/entities/filters/model/types'

import { RarityValue } from '@/shared/types/product'

export interface IFilterConfig {
	key: string
	titleKey: string
	component: ReactNode
	isOverflow?: boolean
}

export interface IRarityConfig {
	key: RarityValue
	value: FilterRarityType
}

export interface ITypeConfig {
	key: string
	value: string
	subtype?: string[]
	parameter?: SubtypeParameter
}

export interface IDeliverySpeedConfig {
	key: string
	value: DeliverySpeedType
}
