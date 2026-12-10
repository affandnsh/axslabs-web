import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Ecosystem from '../components/Ecosystem';
import SavingsCalculator from '../components/SavingsCalculator';
import About from '../components/About';
import ComplianceHub from '../components/ComplianceHub';

export default function HomePage({ onOpenConsultation }) {
  useEffect(() => {
    document.title = 'AXS Labs — Restaurant Technology, Digital Infrastructure & AI Automation';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Kolkata-based digital infrastructure and growth agency for restaurants. Streamline operations, reduce third-party delivery commission dependency, and scale profitability with bespoke digital ecosystems.'
      );
    }
  }, []);

  return (
    <>
      {/* 1. Hero Section (Instant LCP, no entrance opacity delay) */}
      <Hero onOpenConsultation={onOpenConsultation} />

      {/* 2. Core Services Grid */}
      <Services onOpenConsultation={onOpenConsultation} />

      {/* 3. The AXS Ecosystem (3-Column Layout with lazy-loaded media) */}
      <Ecosystem onOpenConsultation={onOpenConsultation} />

      {/* 4. Interactive ROI / Commission Savings Calculator */}
      <SavingsCalculator onOpenConsultation={onOpenConsultation} />

      {/* 5. About Us & Leadership */}
      <About onOpenConsultation={onOpenConsultation} />

      {/* 6. Compliance & Legal Hub */}
      <ComplianceHub />
    </>
  );
}
