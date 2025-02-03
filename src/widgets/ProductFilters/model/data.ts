import { QualityType } from '@/shared/types/product'

import { IRarityConfig, ITypeConfig } from './types'

export const qualityConfig: QualityType[] = ['fn', 'mw', 'ft', 'ww', 'bs']
export const rarityConfig: IRarityConfig[] = [
	{
		key: 'common',
		value: 'Consumer Grade'
	},
	{
		key: 'uncommon',
		value: 'Industrial Grade'
	},
	{
		key: 'rare',
		value: 'Mil-Spec Grade'
	},
	{
		key: 'mythical',
		value: 'Restricted'
	},
	{
		key: 'legendary',
		value: 'Classified'
	},
	{
		key: 'ancient',
		value: 'Covert'
	}
]

export const phaseConfig: string[] = [
	'Phase 1',
	'Phase 2',
	'Phase 3',
	'Phase 4',
	'Emerald',
	'Sapphire',
	'Ruby',
	'Back Pearl'
]

export const typesConfig: ITypeConfig[] = [
	{
		key: 'knives',
		value: '2',
		subtype: [
			'Bayonet',
			'Bowie',
			'Butterfly',
			'Falchion',
			'Flip',
			'Gut',
			'Huntsman',
			'Karambit',
			'M9 Bayonet',
			'Navaja',
			'Shadow Daggers',
			'Stiletto',
			'Talon',
			'Ursus',
			'Classic',
			'Skeleton',
			'Nomad',
			'Survival',
			'Paracord',
			'Kukri'
		],
		by: 'title'
	},
	{
		key: 'gloves',
		value: '13',
		subtype: ['Bloodhound', 'Driver', 'Hand Wraps', 'Hydra', 'Moto', 'Specialist', 'Sport'],
		by: 'title'
	},
	{
		key: 'pistols',
		value: '5',
		subtype: [
			'CZ75-Auto',
			'Desert Eagle',
			'Dual Berettas',
			'Five-SeveN',
			'Glock-18',
			'P2000',
			'P250',
			'R8 Revolver',
			'Tec-9',
			'USP-S'
		],
		by: 'title'
	},
	{
		key: 'smg',
		value: '6',
		subtype: ['MAC-10', 'MP5-SD', 'MP7', 'MP9', 'P90', 'PP-Bizon', 'UMP-45'],
		by: 'title'
	},
	{
		key: 'assault_rifles',
		value: '3',
		subtype: ['AK-47', 'AUG', 'FAMAS', 'Galil AR', 'M4A1-S', 'M4A4', 'SG 553'],
		by: 'title'
	},
	{
		key: 'sniper_rifles',
		value: '4',
		subtype: ['AWP', 'G3SG1', 'SCAR-20', 'SSG 08'],
		by: 'title'
	},
	{
		key: 'shotguns',
		value: '7',
		subtype: ['MAG-7', 'Nova', 'Sawed-Off', 'XM1014'],
		by: 'title'
	},
	{
		key: 'machine_guns',
		value: '8',
		subtype: ['M249', 'Negev'],
		by: 'title'
	},
	{
		key: 'keys',
		value: '1',
		subtype: ['Case Key', 'Capsule Key'],
		by: 'title'
	},
	{
		key: 'charms',
		value: '21'
	},
	{
		key: 'other',
		value: '10,12,14,11,9,18,19,20',
		subtype: ['Stickers', 'Cases', 'Graffiti', 'Music Kits', 'Pins', 'Agents', 'Patches', 'Zeus'],
		by: 'title'
	}
]
// TODO: add subtypes
