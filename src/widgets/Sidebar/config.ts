import { AppRoutes } from "@/shared/config/pages"
import { Gavel, Handshake, LucideProps, PackageOpen, ShoppingCart, Swords } from "lucide-react"

interface ISidebaritem {
  title: string
  link: AppRoutes,
  icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>
}

export const sibebarList: ISidebaritem[] = [
  {
    title: 'store',
    link: AppRoutes.STORE,
    icon: Swords,
  },
  {
    title: 'sell',
    link: AppRoutes.SELL,
    icon: ShoppingCart
  },
  {
    title: 'exchange',
    link: AppRoutes.EXCHANGE,
    icon: Handshake
  },
  {
    title: 'auction',
    link: AppRoutes.AUCTION,
    icon: Gavel
  },
  {
    title: 'random',
    link: AppRoutes.RANDOM,
    icon: PackageOpen
  },
]