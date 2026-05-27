import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import ClientMarquee from './components/ClientMarquee';
import FeaturedWork from './components/FeaturedWork';
import Capabilities from './components/Capabilities';
import Manifesto from './components/Manifesto';
import AboutSection from './components/AboutSection';
import AboutUs from './components/AboutUs';
import ProcessSection from './components/ProcessSection';
import BlogSection from './components/BlogSection';
import RecentBlog from './components/RecentBlog';
import PricingSection from './components/PricingSection';
import WhyBrands from './components/WhyBrands';
import VoiceAISection from './components/VoiceAISection';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';

const MainSite = () => (
  <main className="bg-primary min-h-screen text-white">
    <Hero />
    <ClientMarquee />
    {/* <FeaturedWork /> */}
    <Capabilities />
    <AboutUs />
    <ProcessSection />
    <BlogSection />
    <AboutSection />
    {/* <RecentBlog /> */}
    <PricingSection />
    <WhyBrands />
    <VoiceAISection />
    <FAQ />
    <Testimonials />
    <ContactSection />
    <Footer />
  </main>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainSite />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
