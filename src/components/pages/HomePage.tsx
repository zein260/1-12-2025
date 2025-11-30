@@ .. @@
import React from 'react';
import HeroSection from '../components/sections/HeroSection';
+import AllyFlowDescriptionSection from '../components/sections/AllyFlowDescriptionSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import IndustrySection from '../components/sections/IndustrySection';
import AdvantagesSection from '../components/sections/AdvantagesSection';
import ArticlesSection from '../components/sections/ArticlesSection';
import ChatWidget from '../components/chat/ChatWidget';

const HomePage = () => {
  return (
    <main>
      <HeroSection />
+      <AllyFlowDescriptionSection />
      <WhyChooseSection />
      <IndustrySection />
      <AdvantagesSection />
      <ArticlesSection />
      <ChatWidget />
    </main>
  );
};

export default HomePage;