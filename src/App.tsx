import React, { useEffect } from 'react';
import './App.css';
import Router from './navigation/Router';

function App() {
  const mainRef = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mainRef.current != null) {
      mainRef.current.scrollTo(0, 0);
    }
  }, []);
  return (
    <div ref={mainRef}>
      {' '}
      <Router />
    </div>
  );
}

export default App;
