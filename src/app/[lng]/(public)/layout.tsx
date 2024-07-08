import Header from '@/shared/ui/Header/Header';
import React, { Suspense } from 'react';

const Layout = ({children}: {children: React.ReactNode}) => {
  return (
    <>
      <Header />
        {children}
    </>
  );
};

export default Layout;
