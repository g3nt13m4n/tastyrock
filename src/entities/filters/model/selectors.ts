import { Selector } from './types'

export const selectFilters: Selector = state => ({
	capsule: state.capsule,
	collections: state.collections,
	float: state.float,
	hasCharms: state.hasCharms,
	hasStickers: state.hasStickers,
	isSouvenir: state.isSouvenir,
	isStatTrak: state.isStatTrak,
	phase: state.phase,
	price: state.price,
	quality: state.quality,
	rarity: state.rarity,
	subtypes: state.subtypes,
	types: state.types,
	withDiscount: state.withDiscount,
	deliverySpeed: state.deliverySpeed
})
