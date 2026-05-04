import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

/* ── Tokens ───────────────────────────────────────── */
const GOLD = '#C9A84C';
const GOLD_DIM = 'rgba(201,168,76,0.15)';
const GOLD_BORDER = 'rgba(201,168,76,0.35)';

/* ── Testimonials Data ────────────────────────────── */
const testimonials = [
  {
    id: 1,
    name: 'Aarav Mehta',
    role: 'Founder, UrbanNest Interiors',
    text: 'Redesigned our entire site. Sleek, modern, and drives massive conversions. Exceeded expectations!',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Director, LuxeGlow Studio',
    text: 'True branding & UX masters. They turned our vision into a powerful, high-performing brand ambassador.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 3,
    name: 'Rohan Verma',
    role: 'Co-Founder, FinEdge Solutions',
    text: 'Professional and detail-oriented. A beautiful site that increased our leads by 40%!',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/46.jpg'
  },
  {
    id: 4,
    name: 'Sarah Jenkins',
    role: 'Marketing Lead, Nexus Corp',
    text: 'The attention to detail is unmatched. Our bounce rate dropped by 50% since the redesign.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/65.jpg'
  },
  {
    id: 5,
    name: 'David Thompson',
    role: 'CEO, BrightPath',
    text: 'A game changer for our online presence. The team delivered a visually stunning and fast website.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/22.jpg'
  }
];

const logos = [
  { name: 'NEXA', icon: 'N' },
  { name: 'TechNova', icon: 'T' },
  { name: 'BRIGHTPATH', icon: 'B' },
  { name: 'QUANTUM', icon: 'Q' },
  { name: 'VERTEX', icon: 'V' },
  { name: 'uxora', icon: 'u' }
];

/* ── Main Component ───────────────────────────────── */
const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto slide
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered, nextSlide]);

  const getVisibleCards = () => {
    const prev = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const next = (currentIndex + 1) % testimonials.length;
    return [
      { ...testimonials[prev], position: 'left' },
      { ...testimonials[currentIndex], position: 'center' },
      { ...testimonials[next], position: 'right' }
    ];
  };

  const visibleCards = getVisibleCards();

  return (
    <section 
      id="testimonials"
      className="relative overflow-hidden py-24 px-4 md:px-10 lg:px-20"
      style={{ backgroundColor: '#0A0A0F' }}
    >
      {/* ── Background Elements ── */}
      {/* Dark desk prop blurred image */}
      <div className="absolute inset-0 right-0 left-auto w-full md:w-2/3 lg:w-1/2 opacity-20 pointer-events-none"
           style={{
             backgroundImage: 'url("https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=1200&auto=format&fit=crop")',
             backgroundSize: 'cover',
             backgroundPosition: 'right center',
             maskImage: 'linear-gradient(to right, transparent, black)',
             WebkitMaskImage: 'linear-gradient(to right, transparent, black)'
           }}
      />
      
      {/* Noise */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/asfalt-dark.png")' }} />

      {/* Large decorative gold quote mark */}
      <div className="absolute top-10 left-0 md:left-10 lg:left-20 pointer-events-none select-none opacity-40 mix-blend-screen"
           style={{ fontSize: '300px', lineHeight: 1, fontFamily: 'serif', color: GOLD, filter: 'drop-shadow(0 0 40px rgba(201,168,76,0.4))' }}>
        “
      </div>

      {/* Rotating Gold Ring behind cards */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none border border-[rgba(201,168,76,0.15)]"
        style={{ boxShadow: 'inset 0 0 100px rgba(201,168,76,0.05), 0 0 100px rgba(201,168,76,0.05)' }}
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none border border-[rgba(201,168,76,0.08)]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto flex flex-col items-center pt-10">
        
        {/* ── Header ── */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="font-body text-xs uppercase tracking-[0.3em] mb-4" style={{ color: GOLD }}>
            // TESTIMONIALS
          </div>
          <h2 className="font-heading text-white text-4xl md:text-5xl lg:text-6xl mb-6 tracking-tight">
            What Our <span className="gold-text">Clients Say</span>
          </h2>
          <p className="font-body text-sm md:text-base max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            We take pride in delivering exceptional digital experiences that drive growth and build lasting relationships.
          </p>
        </motion.div>

        {/* ── Cards Slider ── */}
        <div 
          className="relative w-full h-[380px] md:h-[420px] flex items-center justify-center mb-10 perspective-[1200px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence initial={false}>
            {visibleCards.map((card, idx) => {
              const isCenter = card.position === 'center';
              const isLeft = card.position === 'left';
              const isRight = card.position === 'right';

              let xOffset = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 1;

              if (isLeft) {
                xOffset = '-105%';
                scale = 0.85;
                opacity = 0.5;
                zIndex = 0;
              } else if (isRight) {
                xOffset = '105%';
                scale = 0.85;
                opacity = 0.5;
                zIndex = 0;
              } else {
                xOffset = '0%';
                scale = 1;
                opacity = 1;
                zIndex = 20;
              }

              return (
                <motion.div
                  key={card.id}
                  initial={false}
                  animate={{ 
                    x: xOffset, 
                    scale: scale, 
                    opacity: opacity, 
                    zIndex: zIndex 
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                  className={`absolute w-full max-w-[340px] md:max-w-[380px] rounded-[24px] p-8 md:p-10 flex flex-col justify-between group ${!isCenter && 'hidden md:flex'}`}
                  style={{
                    backgroundColor: 'rgba(20,20,25,0.7)',
                    backdropFilter: 'blur(20px)',
                    border: isCenter ? `2px solid ${GOLD}` : `1px solid rgba(255,255,255,0.1)`,
                    boxShadow: isCenter ? `0 0 50px rgba(201,168,76,0.15), inset 0 0 30px rgba(201,168,76,0.05)` : '0 20px 40px rgba(0,0,0,0.4)',
                    height: isCenter ? '100%' : '85%',
                    transition: 'border 0.3s ease, box-shadow 0.3s ease',
                  }}
                  whileHover={isCenter ? { y: -5, boxShadow: `0 15px 60px rgba(201,168,76,0.25), inset 0 0 30px rgba(201,168,76,0.1)` } : {}}
                >
                  {/* Top center quote badge for active card */}
                  {isCenter && (
                    <div className="absolute -top-[24px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                         style={{ background: `radial-gradient(circle, ${GOLD} 0%, #8c7329 100%)`, border: '2px solid rgba(255,255,255,0.1)' }}>
                      <span className="font-serif text-white text-3xl leading-none mt-2">”</span>
                    </div>
                  )}

                  {/* Shimmer effect on hover */}
                  {isCenter && (
                    <span className="pointer-events-none absolute inset-0 -translate-y-full group-hover:translate-y-full transition-transform duration-1000 overflow-hidden rounded-[24px]"
                          style={{ background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.1), transparent)' }} />
                  )}

                  <div className="flex flex-col flex-1 mt-4">
                    <div className="flex justify-between items-start mb-6">
                      <div className="font-serif text-5xl" style={{ color: GOLD, lineHeight: 0.5, opacity: 0.8 }}>“</div>
                      <div className="flex gap-1">
                        {[...Array(card.rating)].map((_, i) => (
                          <Star key={i} size={14} fill={GOLD} color={GOLD} />
                        ))}
                      </div>
                    </div>

                    <p className={`font-body leading-relaxed flex-1 ${isCenter ? 'text-lg text-white font-medium' : 'text-base text-[rgba(255,255,255,0.7)]'}`}>
                      {card.text}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[rgba(255,255,255,0.05)]">
                    <img src={card.image} alt={card.name} className="w-12 h-12 rounded-full object-cover border border-[rgba(255,255,255,0.1)]" />
                    <div>
                      <h4 className="font-body text-white font-semibold text-sm">{card.name}</h4>
                      <p className="font-body text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{card.role}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ── Controls ── */}
        <div className="flex items-center justify-center gap-8 mb-16">
          <button onClick={prevSlide} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid rgba(255,255,255,0.1)` }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}>
            <ChevronLeft size={20} />
          </button>
          
          <div className="flex items-center gap-3">
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: currentIndex === idx ? '24px' : '8px',
                  height: '8px',
                  background: currentIndex === idx ? GOLD : 'rgba(255,255,255,0.2)'
                }}
              />
            ))}
          </div>

          <button onClick={nextSlide} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid rgba(255,255,255,0.1)` }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; }}>
            <ChevronRight size={20} />
          </button>
        </div>

        {/* ── Bottom Logo Strip ── */}
        <div className="w-full pt-10 border-t border-[rgba(255,255,255,0.05)]">
          <div className="flex overflow-x-auto no-scrollbar md:flex-wrap items-center justify-between gap-8 md:gap-12 px-4 opacity-70">
            {logos.map((logo, idx) => (
              <div key={idx} className="flex items-center gap-2 group cursor-pointer whitespace-nowrap transition-all duration-300">
                <div className="w-6 h-6 rounded flex items-center justify-center font-bold text-xs bg-[rgba(255,255,255,0.05)] text-[rgba(255,255,255,0.5)] group-hover:bg-[rgba(201,168,76,0.15)] group-hover:text-[#C9A84C] transition-all duration-300">
                  {logo.icon}
                </div>
                <span className="font-heading tracking-wider uppercase text-sm text-[rgba(255,255,255,0.5)] group-hover:text-[#C9A84C] transition-colors duration-300">
                  {logo.name}
                </span>
              </div>
            ))}
            
            {/* Decorative spark at the end */}
            <svg className="hidden md:block opacity-30" width="24" height="24" viewBox="0 0 32 32">
              <path d="M16 0 L17.5 14.5 L32 16 L17.5 17.5 L16 32 L14.5 17.5 L0 16 L14.5 14.5 Z" fill="#fff" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
