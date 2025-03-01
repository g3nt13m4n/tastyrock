export type OrderType = 'asc' | 'desc' | ''

export interface IStore {
	sort: string
	setSort: (sort: string) => void
}
