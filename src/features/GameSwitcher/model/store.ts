import { devtools } from "zustand/middleware";
import { Game, IGameStore } from "./types";
import { create } from 'zustand';

export const useGameStore = create<IGameStore>()(devtools(((set) => ({
  game: Game.CS,
  setGame: (game) => set({ game }),
}))))