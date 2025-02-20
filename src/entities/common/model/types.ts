import { Currency } from '@/shared/const/currencies'

export enum Game {
	CS = 'cs',
	DOTA = 'dota'
}

export interface IState {
	game: Game
	currency: Currency
}

export interface IActions {
	setGame: (game: Game) => void
	setCurrency: (currency: Currency) => void
}
