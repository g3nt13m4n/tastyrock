import { IState as FilterStore } from '@/entities/filters/model/types'
import { IStore as SortStore } from '@/entities/sort/model/types'

const subtypeParameter = {
	title: 'asset.names.full_like',
	type: 'asset.type'
}

const sortParameter = {
	price: 'pricing.computed',
	float: 'asset.float'
}

const getParamsFromArray = (array: string[], key: string) => {
	return array.length ? array.map(item => `${key}=${item}`).join('&') : ''
}

export function getProductsParams(filters: Partial<FilterStore>, sort: string) {
	const mappingParams = {
		price_gte: filters?.price?.[0] ? `pricing.computed_gte=${filters.price[0]}` : '',
		price_lte: filters?.price?.[1] ? `pricing.computed_lte=${filters.price[1]}` : '',
		discount: filters.withDiscount ? 'pricing.discount_gte=0' : '',
		quality: getParamsFromArray(filters.quality || [], 'asset.quality'),
		rarity: getParamsFromArray(filters.rarity || [], 'asset.rarity'),
		float_gte: filters?.float?.[0] !== 0 ? `asset.float_gte=${filters?.float?.[0]}` : '',
		float_lte: filters?.float?.[1] !== 1 ? `asset.float_lte=${filters?.float?.[1]}` : '',
		phase: getParamsFromArray(filters.phase || [], 'asset.names.full_like'),
		types: getParamsFromArray(filters.types || [], 'asset.type'),
		subtypes: Object.values(filters.subtypes || {})
			.map(v => getParamsFromArray(v.value, subtypeParameter[v.parameter || 'title']))
			.join('&'),
		isStatTrack: filters.isStatTrak ? 'asset.isStatTrak=true' : '',
		hasStickers: filters.hasStickers ? 'stickers_like=.' : '',
		hasCharms: filters.hasCharms ? 'keychains_like=.' : '',
		isSouvenir: filters.isSouvenir ? 'asset.isSouvenir=true' : '',
		collections: getParamsFromArray(filters.collections || [], 'asset.collection.name_like'),
		deliverySpeed: getParamsFromArray(filters.deliverySpeed || [], 'seller.delivery.speed'),
		sort: sort ? `_sort=${sortParameter[sort.split(':')[0] as keyof typeof sortParameter]}` : '',
		order: sort ? `_order=${sort.split(':')[1]}` : ''
	}

	const params = Object.values(mappingParams)
		.map((value, index) => {
			if (!value) return ''
			return value
		})
		.filter(Boolean)
		.join('&')

	return params
}
