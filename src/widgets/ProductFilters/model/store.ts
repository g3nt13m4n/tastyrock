'use client'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

import { QualityType } from '@/shared/types/product'

import { IActions, IState } from './types'

export const initialState: IState = {
	price: ['', ''],
	withDiscount: false,
	quality: [],
	rarity: [],
	type: [],
	float: [0, 1],
	isStatTrak: false,
	isSouvenir: false,
	hasStickers: false,
	hasCharms: false,
	collections: [],
	phase: [],
	capsule: []
}

export const useFilterStore = create<IState & IActions>()(
	devtools(
		set => ({
			...initialState,
			setPrice: price => set({ price }, undefined, 'SET_PRICE'),
			setWithDiscount: withDiscount => set({ withDiscount }, undefined, 'SET_WITH_DISCOUNT'),
			setQuality: quality => set({ quality }, undefined, 'SET_QUALITY'),
			setRarity: rarity => set({ rarity }, undefined, 'SET_RARITY'),
			setType: type => set({ type }, undefined, 'SET_TYPE'),
			setFloat: float =>
				set(
					state => {
						return {
							float: [float[0] >= 0 && float[0] <= 1 ? float[0] : 0, float[1] >= 0 && float[1] <= 1 ? float[1] : 1]
						}
					},
					undefined,
					'SET_FLOAT'
				),
			setIsStatTrak: isStatTrak => set({ isStatTrak }, undefined, 'SET_IS_STAT_TRAK'),
			setIsSouvenir: isSouvenir => set({ isSouvenir }, undefined, 'SET_IS_SOUVENIR'),
			setHasStickers: hasStickers => set({ hasStickers }, undefined, 'SET_HAS_STICKERS'),
			setHasCharms: hasCharms => set({ hasCharms }, undefined, 'SET_HAS_CHARMS'),
			setCollections: collections => set({ collections }, undefined, 'SET_COLLECTIONS'),
			setPhase: phase => set({ phase }, undefined, 'SET_PHASE'),
			setCapsule: capsule => set({ capsule }, undefined, 'SET_CAPSULE')
		}),
		{
			name: 'filter'
		}
	)
)
