'use client'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

import { Currency } from '@/shared/const/currencies'

import { IActions, IState } from './types'

export const initialState: IState = {
	currency: Currency.USD
}
export const useCurrencyStore = create<IState & IActions>()(
	devtools(
		persist(
			set => ({
				...initialState,
				setCurrency: currency => set({ currency }, undefined, 'SET_CURRENCY')
			}),
			{
				name: 'currency'
			}
		)
	)
)
