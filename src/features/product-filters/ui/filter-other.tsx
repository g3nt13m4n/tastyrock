import { useTranslations } from 'next-intl'
import { FC } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useFilterStore } from '@/entities/filters/model/store'

import { useDebounceStore } from '@/shared/lib/use-debounce-store'
import { Checkbox } from '@/shared/ui/checkbox/checkbox'

import cls from './product-filters.module.sass'

interface FilterOtherProps {
	className?: string
	id: string
}

export const FilterOther: FC<FilterOtherProps> = ({ className, id = '' }) => {
	const { isStatTrak, setIsStatTrak, hasStickers, setHasStickers, isSouvenir, setIsSouvenir, hasCharms, setHasCharms } =
		useFilterStore(id)(useShallow(s => s))

	const [isStatTrackState, handleChangeIsStatTrack] = useDebounceStore(isStatTrak, setIsStatTrak)
	const [hasStickersState, handleChangeHasStickers] = useDebounceStore(hasStickers, setHasStickers)
	const [isSouvenirState, handleChangeIsSouvenir] = useDebounceStore(isSouvenir, setIsSouvenir)
	const [hasCharmsState, handleChangeHasCharms] = useDebounceStore(hasCharms, setHasCharms)

	const t = useTranslations()

	return (
		<div className='flex flex-col gap-2'>
			<Checkbox
				isSelected={isStatTrackState}
				onValueChange={handleChangeIsStatTrack}
				label={t('filters.other.stattrak')}
				classNames={{
					base: [cls.checkbox_base, cls._selected],
					label: [cls.checkbox_label]
				}}
			>
				{t('filters.other.stattrak')}
			</Checkbox>
			<Checkbox
				isSelected={hasStickersState}
				onValueChange={handleChangeHasStickers}
				label={t('filters.other.stickers')}
				classNames={{
					base: [cls.checkbox_base, cls._selected],
					label: [cls.checkbox_label]
				}}
			>
				{t('filters.other.stickers')}
			</Checkbox>
			<Checkbox
				isSelected={isSouvenirState}
				onValueChange={handleChangeIsSouvenir}
				label={t('filters.other.souvenir')}
				classNames={{
					base: [cls.checkbox_base, cls._selected],
					label: [cls.checkbox_label]
				}}
			>
				{t('filters.other.souvenir')}
			</Checkbox>
			<Checkbox
				isSelected={hasCharmsState}
				onValueChange={handleChangeHasCharms}
				label={t('filters.other.charms')}
				classNames={{
					base: [cls.checkbox_base, cls._selected],
					label: [cls.checkbox_label]
				}}
			>
				{t('filters.other.charms')}
			</Checkbox>
		</div>
	)
}
