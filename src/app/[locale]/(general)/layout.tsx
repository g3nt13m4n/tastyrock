import React from 'react'

import { Footer } from '@/widgets/footer/ui/footer'
import Header from '@/widgets/header/ui/header'
import { ProjectPreview } from '@/widgets/project-preview/ui/project-preview'
import { Sidebar } from '@/widgets/sidebar/sidebar'

const Layout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className='layout-main'>
			<ProjectPreview />
			<div className='layout-inner min-h-screen grid grid-cols-[120px_1fr] xl:grid-cols-[100px_1fr] lg:grid-cols-1'>
				<Sidebar />
				<div className='layout-content'>
					<Header />
					<div className='pr-[14px] lg:px-[14px]'>{children}</div>
				</div>
			</div>
			<Footer />
		</div>
	)
}

export default Layout
