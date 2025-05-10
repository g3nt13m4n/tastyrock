import { typesConfig } from '../model/data'
import { CheckboxGroup } from '@heroui/react'
import { useTranslations } from 'next-intl'
import { FC, Fragment, useCallback, useState } from 'react'

import { useFilterStore } from '@/entities/filters/model/store'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import cls from './product-filters.module.sass'

interface FilterTypeProps {
	className?: string
	id: string
}

export const FilterType: FC<FilterTypeProps> = ({ className, id }) => {
	const t = useTranslations()
	const types = useFilterStore(id)(state => state.types)
	const setTypes = useFilterStore(id)(state => state.setTypes)
	const [typesState, setTypesState] = useDebounceStore(types, setTypes)
	const subtypes = useFilterStore(id)(state => state.subtypes)
	const setSubtypes = useFilterStore(id)(state => state.setSubtypes)

	return (
		<CheckboxGroup
			value={typesState}
			onChange={setTypesState}
		>
			{typesConfig.map(item => {
				return (
					<Fragment key={item.key}>
						<Checkbox
							value={item.value}
							label={t('filters.type.' + item.key)}
							classNames={{
								base: [cls.checkbox_base, cls._selected],
								label: [cls.checkbox_label]
							}}
						>
							{t('filters.type.' + item.key)}
						</Checkbox>
						{item.subtype && typesState.includes(item.value) && (
							<CheckboxGroup
								value={subtypes[item.value]?.value ?? []}
								onChange={v => setSubtypes(v, item.value, item.parameter)}
								classNames={{
									wrapper: 'flex items-center flex-wrap flex-row gap-1'
								}}
							>
								{item.subtype.map(subtype => (
									<Checkbox
										key={subtype}
										value={subtype}
										theme='empty'
										label={subtype}
										classNames={{
											base: [cls.checkbox_base, cls.checkbox_badge],
											label: [cls.checkbox_label]
										}}
									>
										{subtype}
									</Checkbox>
								))}
							</CheckboxGroup>
						)}
					</Fragment>
				)
			})}
		</CheckboxGroup>
	)
}
