import React from 'react';
import Hero from '../Components/Hero';
import Lumpsum from '../Components/Lumpsum';
import CashToday from '../Components/CashToday';
import Features from '../Components/Features';
import HowToGetStartedSection from '../Components/HowToGetStarted';

function Page1() {
  return (
    <>
      <Hero />
      <Lumpsum />
      <CashToday />
      <Features />
      <HowToGetStartedSection />
    </>
  );
}

export default Page1;
