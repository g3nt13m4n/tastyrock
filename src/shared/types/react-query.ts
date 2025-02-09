export type PaginatedResponse<T> = {
	data: T
	last: number
	next: number | null
	pages: number
	prev: number | null
}
