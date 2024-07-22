import React from 'react'

import Header from '@/widgets/Header/ui/Header'
import { Sidebar } from '@/widgets/Sidebar/Sidebar'

const Layout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className='layout-main'>
			<div className='layout-inner min-h-screen grid grid-cols-[120px_1fr]'>
				<Sidebar />
				<div className='layout-content'>
					<Header />
					{children}
				</div>
			</div>
			{/* <Footer /> */}
		</div>
	)
}

export default Layout
