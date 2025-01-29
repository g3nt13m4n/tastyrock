import { QualityType } from "@/shared/types/product"
import { IRarityConfig, ITypeConfig } from "./types"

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

export const phaseConfig: string[] = ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Emerald', 'Sapphire', 'Ruby', 'Back Pearl']

export const typesConfig: ITypeConfig[] = [
	{
		key: 'knives',
		value: '2'
	},
	{
		key: 'gloves',
		value: '13'
	},
	{
		key: 'pistols',
		value: '5'
	},
	{
		key: 'smg',
		value: '6'
	},
	{
		key: 'assault_rifles',
		value: '3'
	},
	{
		key: 'sniper_rifles',
		value: '4'
	},
	{
		key: 'shotguns',
		value: '7'
	},
	{
		key: 'machine_guns',
		value: '8'
	},
	{
		key: 'keys',
		value: '1'
	},
	{
		key: 'charms',
		value: '21'
	},
	{
		key: 'stickers',
		value: '10'
	},
	{
		key: 'cases',
		value: '12'
	},
	{
		key: 'graffiti',
		value: '14'
	},
	{
		key: 'music_kits',
		value: '11'
	},
	{
		key: 'pins',
		value: '9'
	},
	{
		key: 'agents',
		value: '18'
	},
	{
		key: 'patches',
		value: '19'
	},
	{
		key: 'zues',
		value: '20'
	},
]
// TODO: add subtypes
