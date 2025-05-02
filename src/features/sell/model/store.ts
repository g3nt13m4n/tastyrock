'use client'

import { create } from 'zustand'
import { StorageValue, devtools, persist } from 'zustand/middleware'

import { IActions, IState } from './types'

export const initialState: IState = {
	sell: new Set([]),
	filter: 'all',
	mode: 'default'
}

export const useSellStore = create<IState & IActions>()(
	devtools(
		persist(
			(set, get) => ({
				...initialState,
				addToSell: id =>
					set(
						state => {
							const newSell = new Set(state.sell)
							newSell.add(id)
							return { sell: newSell }
						},
						undefined,
						'ADD_TO_SELL'
					),
				removeFromSell: id =>
					set(
						state => {
							const newSell = new Set(state.sell)
							newSell.delete(id)
							return { sell: newSell }
						},
						undefined,
						'REMOVE_FROM_SELL'
					),
				clearSell: () => set({ sell: new Set() }, undefined, 'CLEAR_SELL'),
				isInSell: id => get().sell.has(id),
				setFilter: filter => set({ filter }, undefined, 'SET_SELL_FILTER'),
				setMode: mode => set({ mode }, undefined, 'SET_SELL_MODE')
			}),
			{
				name: 'sell',
				storage: {
					getItem: name => {
						const str = localStorage.getItem(name)
						if (!str) return null
						const existingValue = JSON.parse(str)
						return {
							...existingValue,
							state: {
								...existingValue.state,
								sell: new Set(existingValue.state.sell)
							}
						}
					},
					setItem: (name, newValue: StorageValue<IState>) => {
						const str = JSON.stringify({
							...newValue,
							state: {
								...newValue.state,
								sell: Array.from(newValue.state.sell)
							}
						})
						localStorage.setItem(name, str)
					},
					removeItem: name => localStorage.removeItem(name)
				}
			}
		),
		{ name: 'sell' }
	)
)
