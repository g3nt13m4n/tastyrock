'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

import { IActions, IState } from './types'

export const initialState: IState = {
	cardIsActive: true
}

export const useUpdateStore = create<IState & IActions>()(
	devtools(
		(set, get) => ({
			...initialState,
			setCardIsIsActive: isActive => set({ cardIsActive: isActive }, undefined, 'SET_CARD_IS_ACTIVE')
		}),
		{ name: 'update' }
	)
)
