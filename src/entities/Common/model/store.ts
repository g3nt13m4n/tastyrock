import { create } from 'zustand';
import { devtools } from "zustand/middleware";
import { ICommonStore } from "./types";
import { Game } from "@/entities/Common/model/types";

export const useCommonStore = create<ICommonStore>()(devtools(((set) => ({
  game: Game.CS,
  setGame: (game) => set({ game }),
}))))