'use client'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

import { IActions, IState } from './types'

export const initialState: IState = {
	type: '',
	status: '',
	sort: 'date'
}

export const useAccountHistoryStore = create<IState & IActions>()(
	devtools(
		persist(
			set => ({
				...initialState,
				setStatus: status => set({ status }, undefined, 'SET_STATUS'),
				setType: type => set({ type }, undefined, 'SET_TYPE'),
				setSort: sort => set({ sort }, undefined, 'SET_SORT')
			}),
			{
				name: 'account-history'
			}
		),
		{ name: 'account-history' }
	)
)
