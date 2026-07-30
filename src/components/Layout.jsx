import React from 'react';
import Header from './Header';

export default function Layout({ children, isTechMode, handleToggle, hasToggled }) {
  return (
    <div className="min-h-screen bg-white">
      <Header isTechMode={isTechMode} handleToggle={handleToggle} hasToggled={hasToggled} />
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}
