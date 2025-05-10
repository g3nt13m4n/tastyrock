'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

import { IActions, IState } from './types'

export const initialState: IState = {
	price: ['', ''],
	withDiscount: false,
	quality: [],
	rarity: [],
	types: [],
	subtypes: {},
	float: [0, 1],
	isStatTrak: false,
	isSouvenir: false,
	hasStickers: false,
	hasCharms: false,
	collections: [],
	phase: [],
	capsule: [],
	deliverySpeed: []
}

const createFilterStore = (id: string) =>
	create<IState & IActions>()(
		devtools(
			set => ({
				...initialState,
				setPrice: price => set({ price }, undefined, 'SET_PRICE'),
				setWithDiscount: withDiscount => set({ withDiscount }, undefined, 'SET_WITH_DISCOUNT'),
				setQuality: quality => set({ quality }, undefined, 'SET_QUALITY'),
				setRarity: rarity => set({ rarity }, undefined, 'SET_RARITY'),
				setTypes: types =>
					set(
						state => {
							const updatedSubtypes = { ...state.subtypes }
							Object.keys(updatedSubtypes).forEach(type => {
								if (!types.includes(type)) {
									delete updatedSubtypes[type]
								}
							})
							return { types: types, subtypes: updatedSubtypes }
						},
						undefined,
						'SET_TYPE'
					),
				setSubtypes: (subtypes, type, parameter) =>
					set(
						state => ({
							subtypes: {
								...state.subtypes,
								[type]: {
									value: subtypes,
									parameter
								}
							}
						}),
						undefined,
						'SET_SUBTYPES'
					),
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
				setCapsule: capsule => set({ capsule }, undefined, 'SET_CAPSULE'),
				setDeliverySpeed: deliverySpeed => set({ deliverySpeed }, undefined, 'SET_DELIVERY_SPEED'),
				resetFilters: () => set(initialState, undefined, 'RESET_FILTERS')
			}),
			{
				name: 'filters-' + id
			}
		)
	)

const filtersStores = new Map<string, ReturnType<typeof createFilterStore>>()

export const useFilterStore = (id: string) => {
	if (!filtersStores.has(id)) {
		filtersStores.set(id, createFilterStore(id))
	}

	return filtersStores.get(id) as ReturnType<typeof createFilterStore>
}
