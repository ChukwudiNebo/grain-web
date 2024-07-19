import React from 'react';
import Footer from '../../components/organisms/footer/Footer';
import Header from '../../components/organisms/header/Header';

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutWrapper = ({ children }: LayoutProps) => {
  return (
    <>
      <div>
        <Header />
        <div>{children}</div>
        <Footer />
      </div>
    </>
  );
};

export default LayoutWrapper;
