'use client'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

import { Game, IActions, IState } from './types'

export const initialState: IState = {
	game: Game.CS
}
export const useCommonStore = create<IState & IActions>()(
	devtools(
		persist(
			set => ({
				...initialState,
				setGame: game => set({ game })
			}),
			{
				name: 'common'
			}
		)
	)
)
