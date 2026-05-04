import React from 'react';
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
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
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
      <FAQ />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  );
}

export default App;
