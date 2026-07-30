import React, { useState } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Methodology from './components/Methodology';
import Portfolio from './components/Portfolio';
import FimePitch from './components/FimePitch';
import Team from './components/Team';
import Footer from './components/Footer';

function App() {
  const [isTechMode, setIsTechMode] = useState(true);
  const [hasToggled, setHasToggled] = useState(false);

  const handleToggle = () => {
    setIsTechMode(!isTechMode);
    setHasToggled(true);
  };

  return (
    <Layout isTechMode={isTechMode} handleToggle={handleToggle} hasToggled={hasToggled}>
      <Hero isTechMode={isTechMode} />
      <Methodology isTechMode={isTechMode} />
      <Portfolio isTechMode={isTechMode} />
      <FimePitch isTechMode={isTechMode} />
      <Team isTechMode={isTechMode} />
      <Footer isTechMode={isTechMode} />
    </Layout>
  );
}

export default App;
