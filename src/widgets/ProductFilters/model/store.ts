'use client'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

import { IActions, IState } from './types'

export const initialState: IState = {
	price: [0, 70000],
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
export const useCommonStore = create<IState & IActions>()(
	devtools(set => ({
		...initialState,
		setPrice: price => set({ price }),
		setWithDiscount: withDiscount => set({ withDiscount }),
		setQuality: quality => set({ quality }),
		setRarity: rarity => set({ rarity }),
		setType: type => set({ type }),
		setFloat: float => set({ float }),
		setIsStatTrak: isStatTrak => set({ isStatTrak }),
		setIsSouvenir: isSouvenir => set({ isSouvenir }),
		setHasStickers: hasStickers => set({ hasStickers }),
		setHasCharms: hasCharms => set({ hasCharms }),
		setCollections: collections => set({ collections }),
		setPhase: phase => set({ phase }),
		setCapsule: capsule => set({ capsule })
	}))
)
