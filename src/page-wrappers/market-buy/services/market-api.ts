import { apiUrl } from "@/shared/const/api";
import { IProductItem } from "@/shared/types/product";

export const marketApi = {
  getProducts: () => {
    return fetch(`${apiUrl}/market_buy`).then(res => res.json() as Promise<IProductItem[]>);
  }
}