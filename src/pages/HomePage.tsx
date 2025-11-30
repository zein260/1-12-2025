import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import AllyFlowDescriptionSection from '../components/sections/AllyFlowDescriptionSection';
import GetStartedSection from '../components/sections/GetStartedSection';

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <AllyFlowDescriptionSection />
      <GetStartedSection />
    </main>
  );
};
export default HomePage;