import { Currency } from "@/shared/const/currencies";
import { ICurrencyItem } from "./types";

export const currencies: ICurrencyItem[] = [
  {
    value: Currency.USD,
    label: `$ ${Currency.USD}`,
  },
  {
    value: Currency.EUR,
    label: `€ ${Currency.EUR}`,
  },
  {
    value: Currency.RUB,
    label: `₽ ${Currency.RUB}`,
  },
]