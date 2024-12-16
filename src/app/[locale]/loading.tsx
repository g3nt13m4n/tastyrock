import { Spinner } from '@nextui-org/react'

export default function Loading() {
	return (
		<div className='h-screen flex items-center justify-center'>
			<Spinner
				size='lg'
				color='current'
			/>
		</div>
	)
}
