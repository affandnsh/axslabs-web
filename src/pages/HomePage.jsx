import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Ecosystem from '../components/Ecosystem';
import SavingsCalculator from '../components/SavingsCalculator';
import About from '../components/About';
import ComplianceHub from '../components/ComplianceHub';

export default function HomePage({ onOpenConsultation }) {
  return (
    <>
      {/* 1. Hero Section */}
      <Hero onOpenConsultation={onOpenConsultation} />

      {/* 2. Core Services Grid */}
      <Services onOpenConsultation={onOpenConsultation} />

      {/* 3. The AXS Ecosystem (3-Column Layout) */}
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
