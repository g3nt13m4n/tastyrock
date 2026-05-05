import localFont from 'next/font/local'

const geometria = localFont({
	src: [
		{ path: './geometria/regular.woff2', weight: '400' },
		{ path: './geometria/medium.woff2', weight: '500' },
		{ path: './geometria/bold.woff2', weight: '700' },
		{ path: './geometria/heavy.woff2', weight: '900' }
	],
	fallback: ['sans-serif'],
	variable: '--font-primary',
	display: 'swap'
})

const magistral = localFont({
	src: [
		{ path: './magistral/medium.woff2', weight: '500' },
		{ path: './magistral/bold.woff2', weight: '700' }
	],
	fallback: ['sans-serif'],
	variable: '--font-secondary',
	display: 'swap'
})

export const fontsVariables = [geometria.variable, magistral.variable].join(' ')
