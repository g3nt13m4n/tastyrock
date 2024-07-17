'use client'

import { gameList } from '../model/games'
import { GameSwitcherProps } from '../model/types'
import clsx from 'clsx'
import { RefreshCw } from 'lucide-react'

import { useCommonStore } from '@/entities/Common/model/store'
import { Game } from '@/entities/Common/model/types'

import cls from './style.module.sass'

const GameSwitcher = ({ className }: GameSwitcherProps) => {
	const game = useCommonStore(state => state.game)
	const setGame = useCommonStore(state => state.setGame)

	const handleClick = (id: Game) => {
		if (id !== game) {
			setGame(id)
		}
	}

	const games = gameList.map(item => (
		<div
			key={item.id}
			className={clsx(
				cls.item,
				item.id === game
					? `bg-transparent ${item.cls}`
					: 'border-[#24222E] bg-[#24222E] text-[#4F4D5E]'
			)}
			onClick={() => handleClick(item.id)}
		>
			<div className={clsx(cls.item_icon)}>
				<item.icon
					width={20}
					height={20}
					fill='currentColor'
				/>
			</div>
		</div>
	))

	return (
		<div
			className={clsx(className, cls.container, 'relative flex items-center')}
		>
			{games}
			<div className={clsx(cls.toggle)}>
				<RefreshCw
					className={cls.toggle_icon}
					color={game === Game.CS ? '#806CF5' : '#f12647'}
					size={13}
				/>
			</div>
		</div>
	)
}

export default GameSwitcher
