import { useProductsSearch } from '../model/use-product-search'
import { Spinner } from '@nextui-org/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

import IconClose from '@/shared/assets/icons/icon-close.svg'
import IconSearch from '@/shared/assets/icons/icon-search.svg'
import Button from '@/shared/ui/button/button'
import { Input } from '@/shared/ui/input/input'

import cls from './product-search.module.sass'

interface SearchInputProps {
	className?: string
}

export const SearchInput: FC<SearchInputProps> = ({ className }) => {
	const [value, setValue] = useState('')
	const { data, error, isFetching } = useProductsSearch({
		searchValue: value
	})

	const t = useTranslations()
	return (
		<div className={clsx(cls.base, className)}>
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
								onClick={() => setValue('')}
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
					base: [cls.base, className],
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
