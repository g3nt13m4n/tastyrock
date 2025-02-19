import { useProductsSearch } from '../model/use-product-search'
import { Spinner } from '@nextui-org/react'
import { useDebounceFn } from 'ahooks'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import IconSearch from '@/shared/assets/icons/icon-search.svg'
import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'

import cls from './product-search.module.sass'

interface SearchInputProps {
	className?: string
}

export const SearchInput: FC<SearchInputProps> = ({ className }) => {
	const [value, setValue] = useState('')
	const { data, error, isFetching } = useProductsSearch({ enabled: !!value, searchValue: value })

	const t = useTranslations()
	return (
		<Input
			value={value}
			onChange={setValue}
			theme='theme-1'
			placeholder={t('labels.search.placeholder')}
			startContent={
				isFetching ? (
					<Spinner
						color='current'
						classNames={{
							wrapper: cls.input_icon,
							circle1: cls.input_spinner_circle,
							circle2: cls.input_spinner_circle
						}}
					/>
				) : (
					<Button
						classNames={{ base: cls.input_btn }}
						isDisabled={!value}
					>
						<IconSearch className={cls.input_icon} />
					</Button>
				)
			}
			endContent={
				<>
					{value && (
						<Button
							classNames={{ base: cls.input_btn }}
							onClick={() => setValue('')}
						>
							<IconClose className={cls.input_icon} />
						</Button>
					)}
				</>
			}
			classNames={{
				base: [cls.base, className],
				inputWrapper: cls.input_wrapper,
				input: cls.input
			}}
		/>
	)
}
