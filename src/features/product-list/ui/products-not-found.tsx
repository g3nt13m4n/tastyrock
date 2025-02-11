import { ScreenMessage } from "@/shared/ui/screen-message/screen-message"
import IconNotFound from '@/shared/assets/icons/icon-not-found.svg'
import { useTranslations } from "next-intl"
import Button from "@/shared/ui/Button/Button"

import cls from './products-list.module.sass'
import { useFilterStore } from "@/entities/Filters/model/store"

export const ProductsNotFound = () => {
  const t = useTranslations()
  const resetFilters = useFilterStore(state => state.resetFilters)
  return (
    <ScreenMessage
      icon={<IconNotFound className="text-[#62616C]" />}
      title={t('system_messages.products_not_found.title')}
      description={t('system_messages.products_not_found.description')}
      actionBar={
        <Button
          theme="primary-outline"
          classNames={{
            base: cls.screen_message_button
          }}
          onClick={resetFilters}
        >
          {t('filters.reset')}
        </Button>
      }
    />
  )
}