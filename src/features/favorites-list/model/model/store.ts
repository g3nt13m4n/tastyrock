'use client'

import { create } from 'zustand'
import { StorageValue, devtools, persist } from 'zustand/middleware'

import { IActions, IState } from './types'

export const initialState: IState = {
	favorites: new Set([]),
	active: false
}

export const useFavoriteStore = create<IState & IActions>()(
	devtools(
		persist(
			(set, get) => ({
				...initialState,
				addToFavorite: id =>
					set(
						state => {
							const newCart = new Set(state.favorites)
							newCart.add(id)
							return { favorites: newCart }
						},
						undefined,
						'ADD_TO_FAVORITE'
					),
				removeFromFavorite: id =>
					set(
						state => {
							const newCart = new Set(state.favorites)
							newCart.delete(id)
							return { favorites: newCart }
						},
						undefined,
						'REMOVE_FROM_FAVORITE'
					),
				isItFavorite: id => get().favorites.has(id),
				setIsActive: isActive => set({ active: isActive }, undefined, 'SET_IS_ACTIVE')
			}),
			{
				name: 'favorites',
				storage: {
					getItem: name => {
						const str = localStorage.getItem(name)
						if (!str) return null
						const existingValue = JSON.parse(str)
						return {
							...existingValue,
							state: {
								...existingValue.state,
								favorites: new Set(existingValue.state.favorites)
							}
						}
					},
					setItem: (name, newValue: StorageValue<IState>) => {
						const str = JSON.stringify({
							...newValue,
							state: {
								...newValue.state,
								favorites: Array.from(newValue.state.favorites)
							}
						})
						localStorage.setItem(name, str)
					},
					removeItem: name => localStorage.removeItem(name)
				}
			}
		),
		{ name: 'favorites' }
	)
)
