import { IDeliverySpeedConfig, IRarityConfig, ITypeConfig } from '@/entities/filters/model/types'

import { QualityType } from '@/shared/types/product'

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
		parameter: 'title'
	},
	{
		key: 'gloves',
		value: '13',
		subtype: ['Bloodhound', 'Driver', 'Hand Wraps', 'Hydra', 'Moto', 'Specialist', 'Sport'],
		parameter: 'title'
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
		parameter: 'title'
	},
	{
		key: 'smg',
		value: '6',
		subtype: ['MAC-10', 'MP5-SD', 'MP7', 'MP9', 'P90', 'PP-Bizon', 'UMP-45'],
		parameter: 'title'
	},
	{
		key: 'assault_rifles',
		value: '3',
		subtype: ['AK-47', 'AUG', 'FAMAS', 'Galil AR', 'M4A1-S', 'M4A4', 'SG 553'],
		parameter: 'title'
	},
	{
		key: 'sniper_rifles',
		value: '4',
		subtype: ['AWP', 'G3SG1', 'SCAR-20', 'SSG 08'],
		parameter: 'title'
	},
	{
		key: 'shotguns',
		value: '7',
		subtype: ['MAG-7', 'Nova', 'Sawed-Off', 'XM1014'],
		parameter: 'title'
	},
	{
		key: 'machine_guns',
		value: '8',
		subtype: ['M249', 'Negev'],
		parameter: 'title'
	},
	{
		key: 'keys',
		value: '1',
		subtype: ['Case Key', 'Capsule Key'],
		parameter: 'title'
	},
	{
		key: 'charms',
		value: '21'
	},
	{
		key: 'other',
		value: '10,12,14,11,9,18,19,20',
		subtype: ['Stickers', 'Cases', 'Graffiti', 'Music Kits', 'Pins', 'Agents', 'Patches', 'Zeus'],
		parameter: 'title'
	}
]

export const deliverySpeedConfig: IDeliverySpeedConfig[] = [
	{
		key: 'instant',
		value: 'instant'
	},
	{
		key: 'fast',
		value: 'fast'
	}
]

export const collectionsConfig: string[] = [
	'Gallery',
	'Graphic Design',
	'2024 Overpass',
	'Sport & Field',
	'Limited Edition Item',
	'Missing Link Charms',
	'Small Arms Charms',
	'Elemental Craft',
	'Character Craft',
	'Kilowatt',
	'2018 Inferno',
	'2018 Nuke',
	'2021 Dust 2',
	'2021 Mirage',
	'2021 Train',
	'2021 Vertigo',
	'Alpha',
	'Ancient',
	'Anubis',
	'Arms Deal',
	'Arms Deal 2',
	'Arms Deal 3',
	'Assault',
	'Aztec',
	'Baggage',
	'Bank',
	'Blacksite',
	'Bravo',
	'Breakout',
	'Broken Fang Agents',
	'Cache',
	'Canals',
	'Chop Shop',
	'Chroma',
	'Chroma 2',
	'Chroma 3',
	'Clutch',
	'Cobblestone',
	'Control',
	'CS20',
	'Danger Zone',
	'Dreams & Nightmares',
	'Dust',
	'Dust 2',
	'eSports 2013',
	'eSports 2013 Winter',
	'eSports 2014 Summer',
	'Falchion',
	'Fracture',
	'Gamma',
	'Gamma 2',
	'Glove',
	'Gods and Monsters',
	'Havoc',
	'Horizon',
	'Huntsman',
	'Inferno',
	'Italy',
	'Lake',
	'Militia',
	'Mirage',
	'Norse',
	'Nuke',
	'Office',
	'Operation Broken Fang',
	'Operation Hydra',
	'Operation Riptide',
	'Overpass',
	'Phoenix',
	'Prisma',
	'Prisma 2',
	'Recoil',
	'Revolver Case',
	'Revolution',
	'Riptide Agents',
	'Rising Sun',
	'Safehouse',
	'Shadow',
	'Shattered Web',
	'Shattered Web Agents',
	'Snakebite',
	'Spectrum',
	'Spectrum 2',
	'St. Marc',
	'Train',
	'Vanguard',
	'Vertigo',
	'Wildfire',
	'Winter Offensive',
	'X-Ray'
]
