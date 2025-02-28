interface INavItem {
	name: string
	link: string
}

interface INavGroup {
	title: string
	items: INavItem[]
}

export const footerNav: INavGroup[] = [
	{
		title: 'nav.trade',
		items: [
			{ name: 'nav.trade', link: '#' },
			{ name: 'nav.sell', link: '#' },
			{ name: 'nav.auction', link: '#' },
			{ name: 'nav.history', link: '#' },
			{ name: 'nav.wiki', link: '#' }
		]
	},
	{
		title: 'nav.market',
		items: [
			{ name: 'nav.buy', link: '#' },
			{ name: 'nav.instant_sell', link: '#' },
			{ name: 'nav.sell', link: '#' },
			{ name: 'nav.cashout', link: '#' },
			{ name: 'nav.prime', link: '#' }
		]
	},
	{
		title: 'nav.additional',
		items: [
			{ name: 'nav.personal_area', link: '#' },
			{ name: 'nav.faq', link: '#' },
			{ name: 'nav.visual_settings', link: '#' },
			{ name: 'nav.item_status', link: '#' },
			{ name: 'nav.trade_bots', link: '#' }
		]
	},
	{
		title: 'nav.terms',
		items: [
			{ name: 'nav.privacy_policy', link: '#' },
			{ name: 'nav.terms_of_use', link: '#' },
			{ name: 'nav.price_policy', link: '#' },
			{ name: 'nav.refund_policy', link: '#' },
			{ name: 'nav.cookie_policy', link: '#' }
		]
	}
]
