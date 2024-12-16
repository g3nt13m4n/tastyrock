import React from 'react'

export type ModeType = 'market' | 'trade'

type ModeTheme = 'red' | 'purple'

export interface Mode {
	label: string
	icon?: React.FC<React.SVGProps<SVGSVGElement>>
	theme: ModeTheme
}
