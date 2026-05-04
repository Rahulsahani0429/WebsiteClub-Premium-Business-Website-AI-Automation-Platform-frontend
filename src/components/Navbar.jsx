import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown, Monitor, Code, Palette, Filter, ShoppingBag, RefreshCw } from 'lucide-react';

const GOLD = '#FDB514';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  // Smooth scroll and active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'work', 'about', 'pricing', 'faq', 'contact'];
      let current = '';

      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          if (window.scrollY >= sectionTop - 150) {
            current = sections[i];
          }
        }
      }
      if (current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const scrollTo = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 120, // scroll-margin-top
        behavior: 'smooth'
      });
    }
  };

  const menuItems = ['Home', 'Services', 'Work', 'About', 'Pricing', 'FAQ', 'Contact'];

  const servicesList = [
    { title: 'Web Design', desc: 'Premium UI/UX, modern layouts, conversion-focused.', icon: <Monitor className="w-5 h-5" /> },
    { title: 'Web Development', desc: 'Fast, scalable, high-performance websites.', icon: <Code className="w-5 h-5" /> },
    { title: 'Brand Identity', desc: 'Logos, visual systems, brand strategy.', icon: <Palette className="w-5 h-5" /> },
    { title: 'Landing Pages & Funnels', desc: 'High-converting pages for leads & sales.', icon: <Filter className="w-5 h-5" /> },
    { title: 'E-Commerce Design', desc: 'Online store UX, checkout optimization.', icon: <ShoppingBag className="w-5 h-5" /> },
    { title: 'Website Redesign', desc: 'Upgrade old sites into premium experiences.', icon: <RefreshCw className="w-5 h-5" /> }
  ];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-[1200px] z-50 pointer-events-none">
        
        {/* Main Navbar Pill */}
        <div 
          className="w-full flex justify-between items-center px-6 py-4 rounded-full pointer-events-auto backdrop-blur-xl transition-all shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
          style={{ 
            background: 'linear-gradient(180deg, rgba(20,20,25,0.95) 0%, rgba(10,10,15,0.95) 100%)',
            border: `1px solid ${GOLD}44`,
            boxShadow: `0 0 20px ${GOLD}15, inset 0 1px 1px rgba(255,255,255,0.1)`
          }}
        >
          {/* Logo */}
          <div 
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center border border-[#FDB514]/40 bg-[#FDB514]/10">
              <span className="font-heading italic text-xl" style={{ color: GOLD }}>W</span>
            </div>
            <span className="font-heading italic text-2xl text-white tracking-tight">WebsiteClub</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6 relative">
            {menuItems.map((item) => {
              const id = item.toLowerCase();
              const isActive = activeSection === id;
              
              return (
                <div 
                  key={item} 
                  className="relative"
                  onMouseEnter={() => item === 'Services' && setIsServicesHovered(true)}
                  onMouseLeave={() => item === 'Services' && setIsServicesHovered(false)}
                >
                  <button 
                    onClick={() => scrollTo(id)}
                    className={`relative py-2 text-sm font-medium font-body transition-colors flex items-center gap-1 bg-transparent ${isActive ? 'text-[#D6A84F]' : 'text-[#d8d8d8] hover:text-[#D6A84F]'}`}
                  >
                    {item}
                    {item === 'Services' && <ChevronDown className="w-4 h-4 opacity-50" />}
                    {isActive && (
                      <motion.div 
                        layoutId="nav-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-[1px]"
                        style={{ background: '#D6A84F' }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>

                  {/* Services Mega Menu (Desktop) */}
                  {item === 'Services' && (
                    <AnimatePresence>
                      {isServicesHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-8 w-[900px] rounded-3xl overflow-hidden pointer-events-auto"
                          style={{ 
                            background: 'linear-gradient(180deg, rgba(20,20,25,0.98) 0%, rgba(10,10,15,0.98) 100%)',
                            border: `1px solid ${GOLD}44`,
                            boxShadow: `0 20px 60px rgba(0,0,0,0.8), 0 0 30px ${GOLD}11`
                          }}
                        >
                          {/* Inner glow top border */}
                          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FDB514] to-transparent opacity-30" />
                          
                          <div className="flex h-full p-8">
                            {/* Left Side: Services Description */}
                            <div className="w-[30%] border-r border-white/10 pr-8 flex flex-col">
                              <h4 className="text-[#FDB514] font-body text-xl font-medium mb-4">Our Services</h4>
                              <p className="text-white/60 font-body text-sm leading-relaxed mb-auto">
                                Everything you need to build a high-performing digital presence.
                              </p>
                              {/* Decorative wave graphic */}
                              <div className="w-full h-24 mt-8 opacity-40">
                                <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full">
                                  <path d="M0 20 Q 25 5, 50 20 T 100 20" fill="none" stroke={GOLD} strokeWidth="0.5" className="opacity-50" />
                                  <path d="M0 25 Q 25 10, 50 25 T 100 25" fill="none" stroke={GOLD} strokeWidth="1" className="opacity-80" />
                                  <path d="M0 30 Q 25 15, 50 30 T 100 30" fill="none" stroke={GOLD} strokeWidth="0.5" className="opacity-50" />
                                </svg>
                              </div>
                            </div>
                            
                            {/* Right Side: Services Grid */}
                            <div className="w-[70%] pl-8 grid grid-cols-2 gap-x-8 gap-y-6">
                              {servicesList.map(service => (
                                <div key={service.title} className="group cursor-pointer flex items-start gap-4">
                                  <div className="text-[#FDB514] mt-1 group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                  </div>
                                  <div>
                                    <h5 className="text-white text-sm font-medium mb-1 group-hover:text-[#FDB514] transition-colors font-body">{service.title}</h5>
                                    <p className="text-white/50 text-xs font-body leading-relaxed">{service.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>

          <div className="hidden lg:flex pointer-events-auto">
            <button className="bg-gradient-to-r from-[#FDB514] to-[#FDE08B] text-black px-6 py-2.5 rounded-full text-sm font-bold font-body flex items-center gap-1 hover:shadow-[0_0_20px_rgba(253,181,20,0.4)] transition-all hover:scale-105">
              Start a Project <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#FDB514] pointer-events-auto border border-[#FDB514]/30"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050505]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 overflow-y-auto"
          >
            <button 
              className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#FDB514] hover:bg-white/5 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col items-center gap-6 w-full max-w-sm mt-12 pb-12">
              {menuItems.map((item) => {
                const id = item.toLowerCase();
                const isActive = activeSection === id;

                // Handle mobile accordion for Services
                if (item === 'Services') {
                  return (
                    <div key={item} className="w-full flex flex-col items-center">
                      <button 
                        onClick={() => setIsServicesHovered(!isServicesHovered)}
                        className={`text-3xl font-heading italic transition-colors w-full text-center flex justify-center items-center gap-2 ${isActive || isServicesHovered ? 'text-[#FDB514]' : 'text-white hover:text-[#FDB514]'}`}
                      >
                        {item} <ChevronDown className={`w-6 h-6 transition-transform ${isServicesHovered ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {isServicesHovered && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="flex flex-col gap-4 mt-6 overflow-hidden w-full px-4"
                          >
                            {servicesList.map(service => (
                              <div key={service.title} className="flex flex-col items-center text-center">
                                <span className="text-[#FDB514] font-body text-lg">{service.title}</span>
                                <span className="text-white/50 text-sm font-body">{service.desc}</span>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <button 
                    key={item} 
                    onClick={() => scrollTo(id)}
                    className={`text-3xl font-heading italic transition-colors w-full text-center ${isActive ? 'text-[#FDB514]' : 'text-white hover:text-[#FDB514]'}`}
                  >
                    {item}
                  </button>
                );
              })}
              <button className="mt-8 w-full bg-gradient-to-r from-[#FDB514] to-[#FDE08B] text-black px-8 py-4 rounded-full text-lg font-bold font-body flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(253,181,20,0.3)]">
                Start Your Project <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
