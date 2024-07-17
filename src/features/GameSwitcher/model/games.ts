import { IGameItem } from "./types";

import IconDota from '@/shared/assets/icons/icon-dota.svg'
import IconCS2 from '@/shared/assets/icons/icon-cs2.svg'
import { Game } from "@/entities/Common/model/types";

export const gameList: IGameItem[] = [
  {
    id: Game.CS,
    icon: IconCS2,
    cls: "border-[#806CF5] text-[#806CF5]",
  },
  {
    id: Game.DOTA,
    icon: IconDota,
    cls: "border-[#f12647] text-[#f12647]",
  },
]