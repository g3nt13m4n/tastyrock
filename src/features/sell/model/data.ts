import IconHandCoins from '@/shared/assets/icons/icon-hand-coins.svg'
import IconRocket from '@/shared/assets/icons/icon-rocket.svg'
import { ProductDto } from '@/shared/types/product'

import { IFilterItem, SellModeProps } from './types'

export const filterItems: IFilterItem[] = [
	{
		value: 'all',
		label: 'filters.sell.all'
	},
	{
		value: 'on_sale',
		label: 'filters.sell.on_sale'
	},
	{
		value: 'no_on_sale',
		label: 'filters.sell.not_on_sale'
	},
	{
		value: 'sellable',
		label: 'filters.sell.sellable'
	},
	{
		value: 'unsellable',
		label: 'filters.sell.unsellable'
	}
]

export const sellMode: SellModeProps[] = [
	{
		value: 'default',
		label: 'filters.sell.mode_default',
		icon: IconHandCoins
	},
	{
		value: 'instant',
		label: 'filters.sell.mode_instant',
		icon: IconRocket
	}
]

export const sellList: ProductDto[] = [
	{
		id: 33587453,
		appId: 730,
		seller: {
			steamId64: '76561198301054381',
			botId: null,
			delivery: {
				speed: 'fast',
				medianTime: 7.23,
				successRate: 83.77
			}
		},
		asset: {
			id: 41718864029,
			names: {
				short: 'AK-47 | Asiimov',
				full: 'StatTrak™ AK-47 | Asiimov (Factory New)',
				identifier: 171581
			},
			images: {
				steam:
					'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV092lnYmGmOHLP7LWnn8f7ZAn0-2UrNytiwK2_hY4MmD7doaVcwU4YFqD-QTrleq80J-8vp-anGwj5HfQSpUJNw'
			},
			isSouvenir: false,
			isStatTrak: true,
			quality: 'fn',
			rarity: 'Covert',
			pattern: 727,
			type: 3,
			caseName: 'Danger Zone Case',
			color: 1,
			collection: {
				name: 'Danger Zone',
				image: null
			},
			float: 0.06979994475841522,
			inspect: 14864916480533098000,
			rank: null
		},
		stickers: [
			{
				collection: {
					name: 'Broken Fang Sticker Collection'
				},
				name: 'Sticker | Battle Scarred (Holo)',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/broken_fang/battle_scarred_holo.c750322c63efc7d935471b8b34da575ca6210162.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-battle-scarred-holo',
				wear: 0,
				pricing: {
					default: 7.74,
					rarity: 1.7
				}
			},
			{
				collection: {
					name: 'Broken Fang Sticker Collection'
				},
				name: 'Sticker | Battle Scarred (Holo)',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/broken_fang/battle_scarred_holo.c750322c63efc7d935471b8b34da575ca6210162.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-battle-scarred-holo',
				wear: 0,
				pricing: {
					default: 7.74,
					rarity: 1.7
				}
			},
			{
				collection: {
					name: 'Broken Fang Sticker Collection'
				},
				name: 'Sticker | Battle Scarred (Holo)',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/broken_fang/battle_scarred_holo.c750322c63efc7d935471b8b34da575ca6210162.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-battle-scarred-holo',
				wear: 0,
				pricing: {
					default: 7.74,
					rarity: 1.7
				}
			},
			{
				collection: {
					name: 'Broken Fang Sticker Collection'
				},
				name: 'Sticker | Battle Scarred (Holo)',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/broken_fang/battle_scarred_holo.c750322c63efc7d935471b8b34da575ca6210162.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-battle-scarred-holo',
				wear: 0,
				pricing: {
					default: 7.74,
					rarity: 1.7
				}
			},
			null
		],
		keychains: null,
		pricing: {
			default: 455.05,
			priceBeforeDiscount: 455.05,
			extra: {
				stickers: 6.8
			},
			discount: 0.0412,
			computed: 436.31,
			basePrice: 436.31,
			priceCoefficient: 1
		},
		links: {}
	},
	{
		id: 33762312,
		appId: 730,
		seller: {
			steamId64: '76561198310817893',
			botId: 115,
			delivery: {
				speed: 'instant',
				medianTime: null,
				successRate: null
			}
		},
		asset: {
			id: 41832271460,
			names: {
				short: 'AWP | Redline',
				full: 'AWP | Redline (Minimal Wear)',
				identifier: 1195
			},
			images: {
				steam:
					'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJB496klb-HnvD8J_WFzjlVvp0gi77Ept2kiwC3_UdtNjvxIYfGd1U8Z1DSrlW5wbzt0MW0ot2XnmqouyHn'
			},
			isSouvenir: false,
			isStatTrak: false,
			quality: 'mw',
			rarity: 'Classified',
			pattern: 660,
			type: 4,
			color: 1,
			collection: {
				name: 'Winter Offensive',
				image: null
			},
			float: 0.1390981674194336,
			inspect: 7639385075016948000
		},
		stickers: [
			{
				collection: {
					name: 'Antwerp 2022 Legends Stickers'
				},
				name: 'Sticker | Natus Vincere (Gold) | Antwerp 2022',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/antwerp2022/navi_gold.33124590f6f7478302ec875f0d6079adce7b182d.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-natus-vincere-gold-antwerp-2022',
				wear: 0,
				pricing: {
					default: 3.12,
					rarity: 0.30000000000000004
				}
			},
			{
				collection: {
					name: 'Antwerp 2022 Legends Stickers'
				},
				name: 'Sticker | Natus Vincere (Gold) | Antwerp 2022',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/antwerp2022/navi_gold.33124590f6f7478302ec875f0d6079adce7b182d.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-natus-vincere-gold-antwerp-2022',
				wear: 0,
				pricing: {
					default: 3.12,
					rarity: 0.30000000000000004
				}
			},
			{
				collection: {
					name: 'Antwerp 2022 Legends Stickers'
				},
				name: 'Sticker | Natus Vincere (Gold) | Antwerp 2022',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/antwerp2022/navi_gold.33124590f6f7478302ec875f0d6079adce7b182d.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-natus-vincere-gold-antwerp-2022',
				wear: 0,
				pricing: {
					default: 3.12,
					rarity: 0.30000000000000004
				}
			},
			{
				collection: {
					name: 'Antwerp 2022 Player Autographs'
				},
				name: 'Sticker | s1mple (Gold) | Antwerp 2022',
				image:
					'https://steamcdn-a.akamaihd.net/apps/730/icons/econ/stickers/antwerp2022/sig_s1mple_gold.78fe15646e52dd1c2260ca6f0aa6b6f636623cf8.png',
				wiki: 'https://wiki.cs.money/ru/stickers/sticker-s1mple-gold-antwerp-2022',
				wear: 0,
				pricing: {
					default: 41.22,
					rarity: 2.1
				}
			},
			null
		],
		keychains: null,
		pricing: {
			default: 89.39,
			priceBeforeDiscount: 92.39,
			extra: {
				stickers: 3
			},
			discount: 0.0395,
			computed: 88.74,
			basePrice: 104.4,
			priceCoefficient: 0.85
		},
		links: {}
	},
	{
		id: 33782430,
		appId: 730,
		seller: {
			steamId64: '76561198323728059',
			botId: 675,
			delivery: {
				speed: 'instant',
				medianTime: null,
				successRate: null
			}
		},
		asset: {
			id: 41822493308,
			names: {
				short: 'AK-47 | B the Monster',
				full: 'AK-47 | B the Monster (Battle-Scarred)',
				identifier: 2598072
			},
			images: {
				steam:
					'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszHZzhQ_N2lh7-GmPnnJ77DqWpavJJOguzA45W721Lg-0o-Zjr7cNWUcAM_Mg2F81joybi-0Zfou5nJy3phuCcn5XfZngv33087g1mZlg'
			},
			isSouvenir: false,
			isStatTrak: false,
			quality: 'bs',
			rarity: 'Covert',
			pattern: 349,
			type: 3,
			color: 5,
			collection: {
				name: 'Overpass 2024',
				image: null
			},
			float: 0.5422908663749695,
			inspect: 9683872687095083000
		},
		stickers: null,
		keychains: null,
		pricing: {
			default: 167.78,
			priceBeforeDiscount: 167.78,
			discount: 0.0395,
			computed: 161.15,
			basePrice: 189.59,
			priceCoefficient: 0.85
		},
		links: {}
	},
	{
		id: 33782057,
		appId: 730,
		seller: {
			steamId64: '76561198808099335',
			botId: 1505,
			delivery: {
				speed: 'instant',
				medianTime: null,
				successRate: null
			}
		},
		asset: {
			id: 41616242539,
			names: {
				short: 'XM1014 | Slipstream',
				full: 'StatTrak™ XM1014 | Slipstream (Minimal Wear)',
				identifier: 582
			},
			images: {
				steam:
					'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgporrf0e1Y07PvRTiVPvYznwL-Nhfb3J7rdqWld_cBOhuDG_Zi72gPg-kpkNmH1LdecclM-N1nXqQC9xe-705e56M6YnHNhsyIhsS3fywv330-alhoksw'
			},
			isSouvenir: false,
			isStatTrak: true,
			quality: 'mw',
			rarity: 'Mil-Spec Grade',
			pattern: 662,
			type: 7,
			color: 2,
			collection: {
				name: 'Gamma 2',
				image: null
			},
			float: 0.08361101895570755,
			inspect: 12450811160687778000
		},
		stickers: null,
		keychains: null,
		pricing: {
			default: 0.8,
			priceBeforeDiscount: 0.8,
			discount: 0.15,
			computed: 0.68,
			basePrice: 0.8,
			priceCoefficient: 0.85
		},
		links: {}
	}
]
