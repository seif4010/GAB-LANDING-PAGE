import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/home/components/HeroSection';
import ServicesSection from '@/app/home/components/ServicesSection';
import StatsSection from '@/app/home/components/StatsSection';
import CalculatorSection from '@/app/home/components/CalculatorSection';
import ContactSection from '@/app/home/components/ContactSection';
import StructuredData from '@/app/home/components/StructuredData';

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <StatsSection />
        <CalculatorSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}