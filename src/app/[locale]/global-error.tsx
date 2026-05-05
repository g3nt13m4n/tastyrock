'use client'

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
	return (
		<html>
			<body className='bg-bg'>
				<div className='relative w-full min-h-screen p-5 flex items-center justify-center'>
					<div className='flex flex-col items-center'>
						<div className='text-center font-black uppercase text-[28px] lg:text-[20px] text-accent'>
							Something went wrong
						</div>
						<button
							onClick={() => window.location.reload()}
							className='mt-8 lg:mt-4 slot primary rounded-[10px] min-w-[200px] h-[50px] px-3 font-bold text-[16px] text-white uppercase lg:rounded-lg lg:h-10 lg:text-[12px]'
						>
							Reset
						</button>
					</div>
				</div>
			</body>
		</html>
	)
}
