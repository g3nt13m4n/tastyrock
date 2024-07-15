export enum Game {
  CS = 'cs',
  DOTA = 'dota',
}

export interface IGameItem {
	id: Game
	icon: React.FC<React.SVGProps<SVGSVGElement>>,
  cls: string,
}

export interface IGameStore {
  game: Game
  setGame: (game: Game) => void
}

export interface GameSwitcherProps {
	className?: string
	onGameChange?: () => void
}