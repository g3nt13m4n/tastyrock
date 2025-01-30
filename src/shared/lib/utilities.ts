export function expandArray(arr: string[]): string[] {
	return arr.flatMap(item => item.split(','))
}
