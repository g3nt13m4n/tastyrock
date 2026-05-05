import { deliverySpeedConfig } from '../model/data'
import { CheckboxGroup } from '@heroui/react'
import { useTranslations } from 'next-intl'
import { FC } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useFilterStore } from '@/entities/filters/model/store'
import { DeliverySpeedType } from '@/entities/filters/model/types'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import cls from './product-filters.module.sass'

interface FilterSpeedProps {
	className?: string
	id: string
}

export const FilterSpeed: FC<FilterSpeedProps> = ({ className, id = '' }) => {
	const t = useTranslations()

	const [deliverySpeed, setDeliverySpeed] = useFilterStore(id)(
		useShallow(state => [state.deliverySpeed, state.setDeliverySpeed])
	)
	const [state, handleChange] = useDebounceStore<DeliverySpeedType[]>(deliverySpeed, setDeliverySpeed)

	return (
		<CheckboxGroup
			value={state as string[]}
			onChange={(value: string[]) => handleChange(value as DeliverySpeedType[])}
		>
			{deliverySpeedConfig.map(item => (
				<Checkbox
					key={item.key}
					value={item.value as string}
					label={t('filters.delivery_speed.' + item.key)}
					classNames={{
						base: [cls.checkbox_base, cls._selected],
						label: [cls.checkbox_label]
					}}
				>
					{t('filters.delivery_speed.' + item.key)}
				</Checkbox>
			))}
		</CheckboxGroup>
	)
}
