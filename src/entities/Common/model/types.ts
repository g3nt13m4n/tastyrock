export enum Game {
  CS = 'cs',
  DOTA = 'dota',
}

export interface ICommonStore {
  game: Game
  setGame: (game: Game) => void
}
