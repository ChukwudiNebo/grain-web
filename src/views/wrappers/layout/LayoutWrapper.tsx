import React, { useEffect } from 'react';
import Footer from '../../components/organisms/footer/Footer';
import Header from '../../components/organisms/header/Header';

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutWrapper = ({ children }: LayoutProps) => {
  const mainRef = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mainRef.current != null) {
      mainRef.current.scrollTo(0, 0);
    }
  }, []);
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
