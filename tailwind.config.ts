import { heroui } from '@heroui/react'
import type { Config } from 'tailwindcss'

const config: Config = {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}'],
	theme: {
		screens: {
			'3xl': { max: '1600px' },
			'2xl': { max: '1536px' },
			xl: { max: '1440px' },
			'3lg': { max: '1367px' },
			'2lg': { max: '1280px' },
			lg: { max: '1200px' },
			'3md': { max: '1024px' },
			'2md': { max: '991px' },
			md: { max: '768px' },
			'3sm': { max: '640px' },
			'2sm': { max: '520px' },
			sm: { max: '420px' },
			xs: { max: '360px' },
			zero: { max: '0px' }
		},
		extend: {
			fontFamily: {
				primary: ['var(--font-primary)'],
				secondary: ['var(--font-secondary)'],
				'primary-reg': ['Geometria Regular', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
				'primary-med': ['Geometria Medium', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
				'primary-bold': ['Geometria Bold', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
				'primary-heavy': ['Geometria Heavy', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
				'primary-heavy-italic': ['Geometria HeavyItalic', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
				'secondary-med': ['Magistral Medium', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif'],
				'secondary-bold': ['Magistral Bold', 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif']
			},
			colors: {
				bg: '#1C1A24',
				'bg-2': '#25232E',
				primary: '#806CF5',
				'secondary-1': '#312F3A',
				'secondary-2': '#25232E',
				'secondary-3': '#75747D',
				'danger-1': '#e33c53',
				'yellow-1': '#f5c96c',
				'success-1': '#268140',
				'success-2': '#7fd32e',
				'success-3': '#5FA62B'
			}
		}
	},
	plugins: [heroui()]
}
export default config
