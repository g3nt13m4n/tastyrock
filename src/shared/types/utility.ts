export type ClassnameType = string | (string | undefined)[] | undefined
export type ClassnamesConfig<K extends string> = {
	[key in K]?: ClassnameType
}
