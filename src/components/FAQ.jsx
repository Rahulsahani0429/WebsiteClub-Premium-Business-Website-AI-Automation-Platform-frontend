import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Clock, PenTool, Smartphone, Settings, TrendingUp, HeadphonesIcon, ArrowRight } from 'lucide-react';

const GOLD = '#FDB514';
const GOLD_LIGHT = '#FDE08B';
const GOLD_DIM = '#A67300';
const BG = '#050505';

/* ─── Animated Bottom Wave ─────────────────────────────────── */
const GoldWaveBottom = () => (
  <div className="absolute bottom-0 left-0 w-full h-[250px] overflow-hidden pointer-events-none z-0">
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="absolute w-[200%] h-full"
      style={{ bottom: 0, animation: 'waveScroll 20s linear infinite' }}
    >
      <defs>
        <linearGradient id="waveGoldFAQ" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0" />
          <stop offset="30%" stopColor={GOLD} stopOpacity="0.4" />
          <stop offset="50%" stopColor={GOLD_LIGHT} stopOpacity="0.7" />
          <stop offset="70%" stopColor={GOLD} stopOpacity="0.4" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Glow shadow */}
      <path
        d="M0,220 C200,100 400,320 600,220 C800,120 1000,320 1200,220 C1300,170 1380,190 1440,170 L1440,320 L0,320 Z"
        fill="url(#waveGoldFAQ)"
        opacity="0.1"
      />
      {/* Wave Line */}
      <path
        d="M0,220 C200,100 400,320 600,220 C800,120 1000,320 1200,220 C1300,170 1380,190 1440,170"
        fill="none"
        stroke="url(#waveGoldFAQ)"
        strokeWidth="1.5"
      />
    </svg>
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="absolute w-[200%] h-full"
      style={{ bottom: '-10%', right: 0, animation: 'waveScrollRev 28s linear infinite' }}
    >
      <path
        d="M0,180 C220,80 440,280 660,180 C880,80 1100,280 1320,180 C1380,150 1420,160 1440,155"
        fill="none"
        stroke={`${GOLD}33`}
        strokeWidth="1.2"
      />
    </svg>
  </div>
);

/* ─── Vortex Canvas Effect ───────────────────────────────── */
const VortexCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    for (let i = 0; i < 200; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * 150,
        speed: (Math.random() * 0.02) + 0.005,
        size: Math.random() * 1.5,
      });
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; // trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.angle += p.speed;
        p.radius += Math.sin(p.angle * 5) * 0.5; // slight wobble
        if (p.radius < 0) p.radius = 150;
        if (p.radius > 200) p.radius = 0;

        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        const opacity = (1 - p.radius / 200).toFixed(2);
        ctx.fillStyle = `rgba(253, 181, 20, ${opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(animId);
  }, []);

  return <canvas ref={canvasRef} width={300} height={300} className="w-full h-full opacity-80" />;
};

/* ─── FAQ Component ──────────────────────────────────────── */
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      icon: <Clock className="w-5 h-5" />,
      question: "How long does a typical project take?",
      answer: "A typical project takes between 4 to 8 weeks. The timeline varies based on the project scope, complexity of custom animations, and responsiveness requirements. We prioritize quality over speed to ensure a premium result."
    },
    {
      icon: <PenTool className="w-5 h-5" />,
      question: "What is your design process?",
      answer: "Our process is divided into four distinct phases: Discovery (understanding your brand), Design (creating the visual system), Development (clean code & animations), and Launch (optimization & deployment). We maintain transparency throughout."
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      question: "Will my website be mobile-friendly?",
      answer: "Absolutely. We follow a mobile-first approach, ensuring that your website looks sharp and functions perfectly on everything from smartphones to high-resolution desktop monitors."
    },
    {
      icon: <Settings className="w-5 h-5" />,
      question: "Do you offer ongoing maintenance?",
      answer: "Yes, we provide premium support packages that include security updates, performance monitoring, and content updates to ensure your website remains a high-performing business asset."
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      question: "Can you help with SEO?",
      answer: "Every website we build follows SEO best practices, including proper heading hierarchy, optimized images, meta tag setup, and fast loading speeds to improve your visibility on search engines."
    }
  ];

  return (
    <section id="faq" className="relative w-full py-24 lg:py-32 overflow-hidden border-t border-white/5" style={{ background: BG }}>
      {/* Background Ambience */}
      <div 
        className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none z-0"
        style={{ 
          background: `radial-gradient(circle, ${GOLD}11 0%, transparent 70%)`,
          filter: 'blur(80px)'
        }}
      />
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none z-0"
        style={{ 
          background: `radial-gradient(circle, ${GOLD}11 0%, transparent 70%)`,
          filter: 'blur(80px)'
        }}
      />
      
      <GoldWaveBottom />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Centered Header */}
        <div className="text-center mb-20 flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-body text-xs md:text-sm uppercase tracking-[0.25em] mb-4"
            style={{ color: GOLD_LIGHT }}
          >
            // Help Center
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-heading text-white text-5xl md:text-6xl lg:text-7xl mb-6"
          >
            Frequently Asked <span className="gold-text italic">Questions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/70 font-body text-base md:text-lg max-w-2xl leading-relaxed"
          >
            Everything you need to know about our process, technology, and how we deliver world-class digital experiences.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Side: Vortex Card & Support */}
          <div className="lg:w-[35%] flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square w-full rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center group"
              style={{ 
                background: 'rgba(255,255,255,0.02)', 
                border: `1px solid ${GOLD}44`,
                boxShadow: `0 20px 60px -10px ${GOLD}11`
              }}
            >
              <div className="absolute inset-0 bg-[#0a0a0a]" />
              {/* Internal Glass Bevel */}
              <div className="absolute inset-2 rounded-[1.5rem] border border-white/5 bg-gradient-to-br from-white/5 to-transparent pointer-events-none z-10" />
              
              {/* Vortex Effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <VortexCanvas />
              </div>

              {/* Center Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#FDB514] opacity-20 blur-2xl rounded-full" />

              {/* Big Question Mark */}
              <span 
                className="relative z-20 font-heading font-bold text-8xl md:text-9xl drop-shadow-2xl transition-transform duration-700 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(180deg, ${GOLD_LIGHT} 0%, ${GOLD} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 0 20px rgba(253,181,20,0.5))'
                }}
              >
                ?
              </span>
            </motion.div>

            {/* Support CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-5 items-start"
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})` }}
                >
                  <HeadphonesIcon className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h4 className="text-white font-body font-semibold text-sm mb-1">Still have a question?</h4>
                  <p className="text-white/50 text-xs font-body">Our support team is here to help.</p>
                </div>
              </div>
              <button 
                className="group relative px-6 py-3 rounded-full font-body font-bold text-xs uppercase tracking-widest flex items-center gap-3 overflow-hidden"
                style={{
                  background: `linear-gradient(90deg, ${GOLD_DIM}, ${GOLD})`,
                  color: '#000',
                  boxShadow: `0 0 20px ${GOLD}33`
                }}
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                <span className="relative z-10">Contact Support</span>
                <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>

          {/* Right Side: Accordion */}
          <div className="lg:w-[65%] flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <FAQItem 
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                index={index}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ faq, isOpen, onClick, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl overflow-hidden transition-all duration-300"
      style={{ 
        background: isOpen ? `linear-gradient(135deg, rgba(253,181,20,0.08) 0%, rgba(0,0,0,0.8) 100%)` : 'rgba(255,255,255,0.02)',
        border: isOpen ? `1px solid ${GOLD}66` : `1px solid rgba(255,255,255,0.05)`,
        boxShadow: isOpen ? `0 10px 40px -10px ${GOLD}22` : 'none'
      }}
    >
      <button 
        onClick={onClick}
        className="w-full px-6 py-5 flex items-center justify-between text-left group transition-all"
      >
        <div className="flex items-center gap-4">
          {/* Icon Circle */}
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300"
            style={{ 
              border: `1px solid ${isOpen ? GOLD : 'rgba(255,255,255,0.1)'}`, 
              color: isOpen ? GOLD_LIGHT : 'rgba(255,255,255,0.5)',
              background: isOpen ? 'rgba(253,181,20,0.1)' : 'transparent'
            }}
          >
            {faq.icon}
          </div>
          <span 
            className="font-body text-base md:text-lg font-medium transition-colors duration-300"
            style={{ color: isOpen ? GOLD_LIGHT : '#fff' }}
          >
            {faq.question}
          </span>
        </div>
        
        {/* Toggle Icon */}
        <div 
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ml-4"
          style={{ 
            background: isOpen ? `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD})` : 'transparent',
            border: isOpen ? 'none' : '1px solid rgba(255,255,255,0.1)'
          }}
        >
          {isOpen ? <Minus className="text-black w-4 h-4" /> : <Plus className="text-white w-4 h-4 group-hover:text-[#FDB514]" />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 pl-[4.5rem]">
              <p className="text-white/70 font-body text-sm md:text-base leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FAQ;
