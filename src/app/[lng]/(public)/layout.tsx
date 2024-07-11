import Header from '@/shared/ui/Header/Header';
import { Sidebar } from '@/shared/ui/Sidebar/Sidebar';
import React, { Suspense } from 'react';

const Layout = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="layout-main min-h-screen grid grid-cols-[120px_1fr]">
      <div className='layout-inner'>
        <Sidebar />
        <div className='layout-content'>
          <Header />
          {children}
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default Layout;
