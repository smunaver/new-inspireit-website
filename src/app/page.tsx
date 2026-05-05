import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ServicesSection from '@/app/components/ServicesSection';
import StatsSection from '@/app/components/StatsSection';
import IndustriesSection from '@/app/components/IndustriesSection';
import SocialProofSection from '@/app/components/SocialProofSection';
import PricingSection from '@/app/components/PricingSection';
import CaseStudySection from '@/app/components/CaseStudySection';
import CTASection from '@/app/components/CTASection';
import FloatingChat from '@/app/components/FloatingChat';
import CyberThreatMapSection from '@/app/components/CyberThreatMapSection';
import ROICalculator from '@/app/components/ROICalculator';
import DowntimeCalculator from '@/app/components/DowntimeCalculator';
import PartnershipBlueprint from '@/app/components/PartnershipBlueprint';
import ComplianceVault from '@/app/components/ComplianceVault';
import ResourceCenter from '@/app/components/ResourceCenter';
import TransparencyFeed from '@/app/components/TransparencyFeed';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SocialProofSection />
        <ServicesSection />
        <DowntimeCalculator />
        <PartnershipBlueprint />
        <ComplianceVault />
        <TransparencyFeed />
        <StatsSection />
        <IndustriesSection />
        <CyberThreatMapSection />
        <CaseStudySection />
        <ROICalculator />
        <PricingSection />
        <ResourceCenter />
        <CTASection />
      </main>
      <Footer />
      <FloatingChat />
    </>
  );
}