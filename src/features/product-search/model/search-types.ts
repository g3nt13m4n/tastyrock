import IconKnife from '@/shared/assets/icons/icon-knife.svg'
import IconPistol from '@/shared/assets/icons/icon-pistol.svg'
import IconRifle from '@/shared/assets/icons/icon-rifle.svg'
import IconSmg from '@/shared/assets/icons/icon-smg.svg'
import IconSniperRifle from '@/shared/assets/icons/icon-sniper-rifle.svg'
import { ISelectItem } from '@/shared/ui/select/select'

interface ISearchType extends ISelectItem {}

export const searchTypes: ISearchType[] = [
	{
		value: '1',
		icon: IconRifle,
		label: 'filters.type.assault_rifles'
	},
	{
		value: '2',
		icon: IconSniperRifle,
		label: 'filters.type.sniper_rifles'
	},
	{
		value: '3',
		icon: IconPistol,
		label: 'filters.type.pistols'
	},
	{
		value: '4',
		icon: IconSmg,
		label: 'filters.type.smg'
	},
	{
		value: '5',
		icon: IconKnife,
		label: 'filters.type.knives'
	}
]
