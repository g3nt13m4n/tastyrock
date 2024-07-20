import React from 'react'

import { Game } from '@/entities/Common/model/types'

export interface IGameItem {
	id: Game
	icon: React.FC<React.SVGProps<SVGSVGElement>>
	cls: string
}

export interface GameSwitcherProps {
	className?: string
	onGameChange?: () => void
}
