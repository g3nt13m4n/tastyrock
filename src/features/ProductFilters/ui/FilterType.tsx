import { typesConfig } from '../model/data'
import { CheckboxGroup } from '@nextui-org/react'
import { useTranslations } from 'next-intl'
import { FC, Fragment } from 'react'

import { useFilterStore } from '@/entities/Filters/model/store'

import { Checkbox } from '@/shared/ui/Checkbox/Checkbox'

import cls from './ProductFilters.module.sass'

interface FilterTypeProps {
	className?: string
}

export const FilterType: FC<FilterTypeProps> = ({ className }) => {
	const t = useTranslations()
	const types = useFilterStore(state => state.types)
	const setTypes = useFilterStore(state => state.setTypes)
	const subtypes = useFilterStore(state => state.subtypes)
	const setSubtypes = useFilterStore(state => state.setSubtypes)

	return (
		<CheckboxGroup
			value={types}
			onChange={setTypes}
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
						{item.subtype && types.includes(item.value) && (
							<CheckboxGroup
								value={subtypes[item.value] || []}
								onChange={subtypes => setSubtypes(item.value, subtypes, item.parameter)}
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
