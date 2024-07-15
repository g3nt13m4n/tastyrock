import { AppRoutes } from "@/shared/config/pages"

interface INavItem {
  title: string
  link: AppRoutes,
}

export const navList: INavItem[] = [
  {
    title: 'faq',
    link: AppRoutes.FAQ,
  },
  {
    title: 'rules',
    link: AppRoutes.RULES,
  },
  {
    title: 'support',
    link: AppRoutes.SUPPORT,
  },
  {
    title: 'wiki',
    link: AppRoutes.WIKI,
  },
  {
    title: 'blog',
    link: AppRoutes.BLOG,
  },
  {
    title: 'about',
    link: AppRoutes.ABOUT,
  }
]