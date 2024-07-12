import { pages } from "../config/pages";

export const getPageFromPath = (pathname: string) => {
  const page = pathname.split('/')[2];
  return pages[page ? page : ''];
}