'use client'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

import { Currency } from '@/shared/const/currencies'

import { Game, IActions, IState } from './types'

export const initialState: IState = {
	game: Game.CS,
	currency: Currency.USD
}
export const useCommonStore = create<IState & IActions>()(
	devtools(
		persist(
			set => ({
				...initialState,
				setGame: game => set({ game }),
				setCurrency: currency => set({ currency })
			}),
			{
				name: 'common'
			}
		)
	)
)
