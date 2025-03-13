'use client'

import { create } from 'zustand'
import { StorageValue, devtools, persist } from 'zustand/middleware'

import { IActions, IState } from './types'

export const initialState: IState = {
	cart: new Set([])
}

export const useCartStore = create<IState & IActions>()(
	devtools(
		persist(
			(set, get) => ({
				...initialState,
				addToCart: id =>
					set(
						state => {
							const newCart = new Set(state.cart)
							newCart.add(id)
							return { cart: newCart }
						},
						undefined,
						'ADD_TO_CART'
					),
				removeFromCart: id =>
					set(
						state => {
							const newCart = new Set(state.cart)
							newCart.delete(id)
							return { cart: newCart }
						},
						undefined,
						'REMOVE_FROM_CART'
					),
				clearCart: () => set({ cart: new Set() }),
				isInCart: id => get().cart.has(id)
			}),
			{
				name: 'cart',
				storage: {
					getItem: name => {
						const str = localStorage.getItem(name)
						if (!str) return null
						const existingValue = JSON.parse(str)
						return {
							...existingValue,
							state: {
								...existingValue.state,
								cart: new Set(existingValue.state.cart)
							}
						}
					},
					setItem: (name, newValue: StorageValue<IState>) => {
						const str = JSON.stringify({
							...newValue,
							state: {
								...newValue.state,
								cart: Array.from(newValue.state.cart)
							}
						})
						localStorage.setItem(name, str)
					},
					removeItem: name => localStorage.removeItem(name)
				}
			}
		),
		{ name: 'cart' }
	)
)
