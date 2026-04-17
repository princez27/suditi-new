import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import MarqueeBand from '../components/MarqueeBand';
import FashioningSection from '../components/FashioningSection';
import BusinessesSection from '../components/BusinessesSection';
import SustainabilitySection from '../components/SustainabilitySection';
import CSRSection from '../components/CSRSection';
import FinancialsSection from '../components/FinancialsSection';
import AnnualReportSection from '../components/AnnualReportSection';
import NewsroomSection from '../components/NewsroomSection';
import CareersSection from '../components/CareersSection';
import GroupWebsitesSection from '../components/GroupWebsitesSection';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';

const Home = () => {
  // Simple scroll-reveal using IntersectionObserver
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="relative">
      <Navbar />
      <HeroSlider />
      <MarqueeBand />
      <FashioningSection />
      <BusinessesSection />
      <SustainabilitySection />
      <CSRSection />
      <FinancialsSection />
      <AnnualReportSection />
      <NewsroomSection />
      <CareersSection />
      <GroupWebsitesSection />
      <Footer />
      <CookieBanner />
    </main>
  );
};

export default Home;
