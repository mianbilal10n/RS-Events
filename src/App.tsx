import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  DecorationPackage,
  DecorationService,
  DecorationStyleItem,
  businessConfig,
  hasValidPhone,
} from './config/BusinessConfig';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { DecorationStyles } from './components/DecorationStyles';
import { DecorationPlanner, PlannerPrefill } from './components/DecorationPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DecorationProcess } from './components/DecorationProcess';
import { PackagesSection } from './components/PackagesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppWidget } from './components/WhatsAppButton';

const CATEGORY_TO_EVENT_TYPE: Record<string, string> = {
  'Wedding Stages': 'Wedding',
  Mehndi: 'Mehndi',
  Mayun: 'Mayun',
  Nikkah: 'Nikkah',
  Barat: 'Barat',
  Walima: 'Walima',
  Engagement: 'Engagement',
  Birthdays: 'Birthday',
  'Floral Decoration': 'Other',
  'Event Entrances': 'Wedding',
};

function RSEventsWebsite() {
  const [plannerPrefill, setPlannerPrefill] = useState<PlannerPrefill>({
    nonce: 0,
  });

  // Sync canonical URL & confirmed LocalBusiness JSON-LD dynamically without inventing unconfirmed location/phone
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.href =
        businessConfig.canonicalUrl && !businessConfig.canonicalUrl.includes('example.com')
          ? businessConfig.canonicalUrl
          : window.location.origin + window.location.pathname;
    }

    const ldScript = document.getElementById('rs-events-localbusiness-ld');
    if (ldScript) {
      const ldData: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: businessConfig.businessName,
        description:
          'Event decoration and floral styling brand specializing in wedding stages, Mehndi, Mayun, Nikkah, Barat, Walima, and customized celebration setups.',
      };

      if (hasValidPhone(businessConfig)) {
        ldData.telephone = businessConfig.displayPhone;
      }

      const hasVerifiedAddress =
        businessConfig.completeAddress &&
        !businessConfig.completeAddress.includes('OWNER TO CONFIRM');
      const hasVerifiedCity =
        businessConfig.city && !businessConfig.city.includes('OWNER TO CONFIRM');

      if (hasVerifiedAddress || hasVerifiedCity) {
        ldData.address = {
          '@type': 'PostalAddress',
          ...(hasVerifiedAddress ? { streetAddress: businessConfig.completeAddress } : {}),
          ...(hasVerifiedCity ? { addressLocality: businessConfig.city } : {}),
        };
      }

      const enabledServiceNames = businessConfig.services
        .filter((s) => s.enabled)
        .map((s) => s.title.en);
      if (enabledServiceNames.length > 0) {
        ldData.hasOfferCatalog = {
          '@type': 'OfferCatalog',
          name: 'Event Decoration Services',
          itemListElement: enabledServiceNames.map((name) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name,
            },
          })),
        };
      }

      ldScript.textContent = JSON.stringify(ldData);
    }
  }, []);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (service: DecorationService) => {
    setPlannerPrefill({
      eventType: service.plannerEventType,
      requirements: `Inquiry regarding ${service.title.en}`,
      nonce: Date.now(),
    });
    scrollToSection('#planner');
  };

  const handleSelectStyleForQuote = (style: DecorationStyleItem) => {
    setPlannerPrefill({
      style: style.plannerStyleId,
      requirements: `Interested in the ${style.name.en} decoration style`,
      nonce: Date.now(),
    });
    scrollToSection('#planner');
  };

  const handleSelectCategoryForQuote = (category: string) => {
    setPlannerPrefill({
      eventType: CATEGORY_TO_EVENT_TYPE[category] || 'Wedding',
      requirements: `Inquiry inspired by ${category} decoration concepts`,
      nonce: Date.now(),
    });
    scrollToSection('#planner');
  };

  const handleSelectPackage = (pkg: DecorationPackage) => {
    setPlannerPrefill({
      requirements: `Requesting custom quotation for ${pkg.name.en}`,
      nonce: Date.now(),
    });
    scrollToSection('#planner');
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF8F3] text-[#0A0A0A] flex flex-col">
      {/* Section 01: Sticky Navigation */}
      <Navbar onRequestQuote={() => scrollToSection('#planner')} />

      <main className="flex-1 w-full">
        {/* Section 02: Cinematic Hero */}
        <HeroSection
          onExplore={() => scrollToSection('#services')}
          onRequestQuote={() => scrollToSection('#planner')}
        />

        {/* Section 03: Occasion Marquee */}
        <MarqueeSection />

        {/* Section 04: About RS Events */}
        <AboutSection onPlanClick={() => scrollToSection('#planner')} />

        {/* Section 05: Event Decoration Services */}
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Section 06: Signature Decoration Styles */}
        <DecorationStyles onSelectStyleForQuote={handleSelectStyleForQuote} />

        {/* Section 07: Interactive 5-Step Decoration Inquiry Planner */}
        <DecorationPlanner prefill={plannerPrefill} />

        {/* Section 08: Decoration Portfolio */}
        <PortfolioGallery onRequestCategoryQuote={handleSelectCategoryForQuote} />

        {/* Section 09: Before and After Venue Transformation */}
        <BeforeAfterSlider />

        {/* Section 10: Why Choose RS Events */}
        <WhyChooseUs />

        {/* Section 11: Our Decoration Process */}
        <DecorationProcess />

        {/* Section 12: Decoration Packages (Hidden until owner confirms) */}
        <PackagesSection onSelectPackage={handleSelectPackage} />

        {/* Section 13: Client Testimonials (Hidden until genuine reviews are supplied) */}
        <Testimonials />

        {/* Section 14: FAQ */}
        <FAQSection />

        {/* Section 15: Contact & Location */}
        <ContactSection />
      </main>

      {/* Section 16: Premium Footer */}
      <Footer />

      {/* Floating WhatsApp Widget (Hidden until valid WhatsApp number is configured) */}
      <FloatingWhatsAppWidget />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <RSEventsWebsite />
      </LanguageProvider>
    </MotionConfig>
  );
}
