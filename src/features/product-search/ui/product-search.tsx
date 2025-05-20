'use client'

import { searchTypes } from '../model/search-types'
import { useProductsSearch } from '../model/use-product-search'
import { Spinner } from '@heroui/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import IconSearch from '@/shared/assets/icons/icon-search.svg'
import { ClassnamesConfig } from '@/shared/types/utility'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'
import Select from '@/shared/ui/select/select'

import cls from './product-search.module.sass'

type ClassnamesKeys = 'base' | 'input_base'

interface SearchInputProps {
	classNames?: ClassnamesConfig<ClassnamesKeys>
	withTypes?: boolean
}

export const SearchInput: FC<SearchInputProps> = ({ classNames, withTypes = true }) => {
	const [value, setValue] = useState('')
	const { data, error, isFetching } = useProductsSearch({
		searchValue: value
	})

	const [searchType, setSearchType] = useState('1')

	const getSearchType = (value: string) => {
		return searchTypes.find(item => item.value === value) || searchTypes[0]
	}

	const t = useTranslations()
	return (
		<div className={clsx(cls.base, 'flex items-center gap-4', classNames?.base)}>
			{withTypes && (
				<Select
					items={searchTypes}
					value={getSearchType(searchType)}
					onChangeValue={setSearchType}
					disableSelectorIcon
					disableSelectedLabel
					placement='bottom-start'
					isPopoverInContainer
				/>
			)}
			<Input
				value={value}
				onChange={setValue}
				theme='theme-1'
				placeholder={t('labels.search.placeholder')}
				endContent={
					<>
						{value && (
							<Button
								classNames={{ base: cls.input_btn }}
								onPress={() => setValue('')}
							>
								<IconClose className={cls.input_icon} />
							</Button>
						)}
						<Button
							classNames={{ base: cls.input_btn }}
							isDisabled={!value}
							disableRipple
						>
							{isFetching ? (
								<Spinner
									color='current'
									classNames={{
										wrapper: cls.input_spinner,
										circle1: cls.input_spinner_circle,
										circle2: cls.input_spinner_circle
									}}
								/>
							) : (
								<IconSearch className={cls.input_icon} />
							)}
						</Button>
					</>
				}
				classNames={{
					base: clsx(cls.base, classNames?.input_base),
					inputWrapper: cls.input_wrapper,
					input: cls.input
				}}
			/>
			{data && (
				<div className={clsx(cls.popup, 'scrollbar-2')}>
					{data.data.map(item => (
						<div
							key={item.id}
							className={cls.item}
						>
							{item.asset.names.full}
						</div>
					))}
				</div>
			)}
		</div>
	)
}
