export interface IState {
	favorites: Set<number>
	active: boolean
}

export interface IActions {
	addToFavorite: (id: number) => void
	removeFromFavorite: (id: number) => void
	isItFavorite: (id: number) => boolean
	setIsActive: (isActive: boolean) => void
}
