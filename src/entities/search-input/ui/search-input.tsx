import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconSearch from '@/shared/assets/icons/icon-search.svg'
import { Input } from '@/shared/ui/input/input'

import cls from './search-input.module.sass'

interface SearchInputProps {
	className?: string
}

export const SearchInput: FC<SearchInputProps> = ({ className }) => {
	const [value, setValue] = useState('')

	const t = useTranslations()
	return (
		<Input
			value={value}
			onChange={setValue}
			theme='theme-1'
			placeholder={t('labels.search.placeholder')}
			endContent={<IconSearch className={cls.input_icon} />}
			classNames={{
				base: [cls.base, className],
				inputWrapper: cls.input_wrapper,
				input: cls.input
			}}
		/>
	)
}
