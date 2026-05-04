import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Palette, Target, Code2, ArrowRight, Trophy, Star, Clock, Users } from 'lucide-react';

/* ── Design tokens ─────────────────────────────────── */
const GOLD        = '#C9A84C';
const GOLD_DIM    = 'rgba(201,168,76,0.15)';
const GOLD_BORDER = 'rgba(201,168,76,0.35)';
const CARD_BG     = 'rgba(255,255,255,0.04)';

/* ── Feature list ──────────────────────────────────── */
const features = [
  {
    Icon: Palette,
    title: 'Premium UI/UX Design',
    desc: 'We create clean, modern, and user-focused designs that reflect your brand and engage your audience.',
  },
  {
    Icon: Target,
    title: 'Conversion-Driven Strategy',
    desc: 'Every design decision is backed by strategy to turn visitors into customers and clicks into growth.',
  },
  {
    Icon: Code2,
    title: 'High-Performance Development',
    desc: 'We build fast, secure, and scalable websites using the latest technologies for peak performance.',
  },
];

/* ── Stats ─────────────────────────────────────────── */
const stats = [
  { Icon: Users,  value: '200+', label: 'Projects Delivered'   },
  { Icon: Star,   value: '98%',  label: 'Client Satisfaction'  },
  { Icon: Clock,  value: '8+',   label: 'Years of Experience'  },
  { Icon: Trophy, value: '50+',  label: 'Brands Empowered'     },
];

/* ── Count-up hook ─────────────────────────────────── */
const useCountUp = (target, duration = 1800, inView = false) => {
  const [count, setCount] = useState('0');
  useEffect(() => {
    if (!inView) return;
    const numeric = parseInt(target.replace(/\D/g, ''), 10);
    const suffix  = target.replace(/[0-9]/g, '');
    let start = 0;
    const step = numeric / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, numeric);
      setCount(Math.floor(start) + suffix);
      if (start >= numeric) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
};

/* ── Stat card ─────────────────────────────────────── */
const StatCard = ({ Icon, value, label, inView }) => {
  const display = useCountUp(value, 1600, inView);
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: `0 12px 40px rgba(201,168,76,0.18)` }}
      className="group relative flex flex-col items-center justify-center p-5 rounded-2xl overflow-hidden cursor-default"
      style={{
        background: 'rgba(10,10,15,0.85)',
        border: `1px solid ${GOLD_BORDER}`,
        backdropFilter: 'blur(12px)',
        transition: 'all 0.35s ease',
      }}
    >
      {/* Shimmer */}
      <span className="pointer-events-none absolute inset-0 -translate-y-full group-hover:translate-y-full transition-transform duration-700"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.06), transparent)' }} />
      <Icon size={20} style={{ color: GOLD, marginBottom: '8px' }} strokeWidth={1.4} />
      <span className="font-heading italic text-3xl font-bold leading-none mb-1" style={{ color: GOLD }}>
        {display}
      </span>
      <span className="font-body text-[11px] text-center uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.45)' }}>
        {label}
      </span>
    </motion.div>
  );
};

/* ── Feature row ───────────────────────────────────── */
const FeatureItem = ({ Icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.55, delay: 0.15 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -3, boxShadow: `0 8px 32px rgba(201,168,76,0.15), 0 0 0 1px ${GOLD_BORDER}` }}
    className="group relative flex gap-4 p-4 rounded-xl overflow-hidden cursor-default"
    style={{
      background: CARD_BG,
      border: `1px solid rgba(201,168,76,0.12)`,
      backdropFilter: 'blur(10px)',
      transition: 'all 0.35s ease',
    }}
  >
    {/* Border sweep top → bottom */}
    <span className="pointer-events-none absolute left-0 top-0 w-[1.5px] h-0 group-hover:h-full z-10 transition-all duration-600"
      style={{ background: `linear-gradient(180deg, transparent, ${GOLD}, transparent)` }} />
    {/* Shimmer */}
    <span className="pointer-events-none absolute inset-0 -translate-y-full group-hover:translate-y-full transition-transform duration-700"
      style={{ background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.05), transparent)' }} />

    <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mt-0.5"
      style={{ background: GOLD_DIM, border: `1px solid ${GOLD_BORDER}` }}>
      <Icon size={18} style={{ color: GOLD }} strokeWidth={1.4} />
    </div>
    <div>
      <h4 className="font-body font-bold text-white text-sm mb-1">{title}</h4>
      <p className="font-body text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{desc}</p>
    </div>
  </motion.div>
);

/* ── Main Section ──────────────────────────────────── */
const AboutUs = () => {
  const sectionRef = useRef(null);
  const statsRef   = useRef(null);
  const statsInView = useInViewOnce(statsRef);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.0]);

  return (
    <section
      ref={sectionRef}
      id="about-us"
      className="relative overflow-hidden py-24 px-4 md:px-10 lg:px-20"
      style={{ background: '#0A0A0F' }}
    >
      {/* Geometric line pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, ${GOLD} 0, ${GOLD} 1px, transparent 1px, transparent 80px),
                            repeating-linear-gradient(90deg, ${GOLD} 0, ${GOLD} 1px, transparent 1px, transparent 80px)`,
        }} />

      {/* Radial gold glow — right side */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)`, filter: 'blur(80px)' }} />

      {/* Noise */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/asfalt-dark.png")' }} />

      {/* Decorative spark — bottom right */}
      <svg className="absolute bottom-12 right-12 opacity-20 pointer-events-none" width="32" height="32" viewBox="0 0 32 32">
        <path d="M16 0 L17.5 14.5 L32 16 L17.5 17.5 L16 32 L14.5 17.5 L0 16 L14.5 14.5 Z" fill={GOLD} />
      </svg>

      <div className="relative z-10 max-w-[1300px] mx-auto">

        {/* ═══ MAIN TWO-COLUMN ROW ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-start">

          {/* ── LEFT: Image + Stats ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Image card */}
            <div
              className="relative rounded-2xl overflow-hidden group cursor-default"
              style={{
                border: `1px solid ${GOLD_BORDER}`,
                boxShadow: `0 0 60px rgba(201,168,76,0.12), 0 0 0 1px rgba(201,168,76,0.08)`,
              }}
            >
              {/* Slow parallax zoom */}
              <motion.div style={{ scale: imgScale }} className="w-full">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop"
                  alt="WebsiteClub Agency Workspace"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ height: '420px', filter: 'brightness(0.65) saturate(0.8)' }}
                />
              </motion.div>

              {/* Dark overlay gradient */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(10,10,15,0.5) 0%, rgba(10,10,15,0.2) 50%, rgba(10,10,15,0.7) 100%)' }} />

              {/* Golden ring / glow arc */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-[340px] h-[340px] rounded-full opacity-20"
                  style={{
                    border: `1px solid ${GOLD}`,
                    boxShadow: `0 0 60px ${GOLD}`,
                    background: 'transparent',
                  }} />
              </div>

              {/* Logo watermark */}
              <div className="absolute top-6 left-6">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center font-heading italic font-bold text-sm"
                      style={{ background: GOLD_DIM, border: `1px solid ${GOLD_BORDER}`, color: GOLD }}>
                      W
                    </div>
                    <span className="font-heading italic text-white text-sm font-bold tracking-wider">WEBSITECLUB</span>
                  </div>
                  <span className="font-body text-[9px] uppercase tracking-[0.3em]" style={{ color: GOLD, paddingLeft: '40px' }}>
                    Design · Build · Grow
                  </span>
                </div>
              </div>

              {/* Bottom corner gold accent lines */}
              <div className="absolute bottom-0 left-0 w-16 h-[1px]" style={{ background: GOLD }} />
              <div className="absolute bottom-0 left-0 w-[1px] h-16" style={{ background: GOLD }} />
              <div className="absolute top-0 right-0 w-16 h-[1px]" style={{ background: GOLD }} />
              <div className="absolute top-0 right-0 w-[1px] h-16" style={{ background: GOLD }} />
            </div>

            {/* ── Stats row ── */}
            <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3">
              {stats.map((s, i) => (
                <StatCard key={i} {...s} inView={statsInView} />
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Content ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-[1px]" style={{ background: GOLD }} />
              <span className="font-body text-xs uppercase tracking-[0.35em]" style={{ color: GOLD }}>About Us</span>
            </div>

            {/* Heading */}
            <h2 className="font-heading text-white text-4xl md:text-5xl leading-[1.05] tracking-[-1px] mb-6">
              We Don't Just Design Websites — We <span className="gold-text">Craft Digital Experiences</span>
            </h2>

            {/* Thin gold rule under heading */}
            <div className="w-16 h-[2px] mb-6" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />

            {/* Paragraphs */}
            <p className="font-body text-sm md:text-base leading-relaxed mb-4"
              style={{ color: 'rgba(255,255,255,0.6)' }}>
              At WebsiteClub, we believe a website is more than just design — it's your brand's
              first impression, your silent salesman, and your growth engine.
            </p>
            <p className="font-body text-sm md:text-base leading-relaxed mb-8"
              style={{ color: 'rgba(255,255,255,0.5)' }}>
              We combine modern UI design, conversion-focused strategy, and premium animations to
              create websites that don't just look beautiful — they perform.
            </p>

            {/* Feature list */}
            <div className="flex flex-col gap-3 mb-8">
              {features.map((f, i) => (
                <FeatureItem key={i} {...f} index={i} />
              ))}
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ y: -3, boxShadow: `0 12px 50px rgba(201,168,76,0.3)` }}
              className="group relative w-full flex items-center justify-center gap-3 py-4 rounded-xl font-body font-bold text-sm uppercase tracking-[0.25em] overflow-hidden"
              style={{
                background: 'rgba(10,10,15,0.9)',
                border: `1px solid ${GOLD_BORDER}`,
                color: GOLD,
                transition: 'all 0.35s ease',
              }}
            >
              {/* Shimmer */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                style={{ background: `linear-gradient(90deg, transparent, rgba(201,168,76,0.08), transparent)` }} />
              <span className="relative z-10">Work With Us</span>
              <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-2" />
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

/* ── Simple one-shot inView hook ───────────────────── */
function useInViewOnce(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

export default AboutUs;
