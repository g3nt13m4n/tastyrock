export interface IState {
	cart: Set<number>
}

export interface IActions {
	addToCart: (id: number) => void
	removeFromCart: (id: number) => void
	clearCart: () => void
	isInCart: (id: number) => boolean
}
