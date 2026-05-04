import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/* ─── STEP DATA ─────────────────────────────────────── */
const steps = [
  {
    number: '01',
    title: 'Discovery',
    desc: 'We listen first. Understanding your business, your audience, and your ambitions.',
    image: '/process_discovery.png',
    color: 'rgba(99,102,241,0.9)',
    glow: 'rgba(99,102,241,0.3)',
    border: 'rgba(99,102,241,0.35)',
  },
  {
    number: '02',
    title: 'Strategy',
    desc: 'We map the path forward. Clear objectives, measurable outcomes, no guesswork.',
    image: '/process_strategy.png',
    color: 'rgba(139,92,246,0.9)',
    glow: 'rgba(139,92,246,0.3)',
    border: 'rgba(139,92,246,0.35)',
  },
  {
    number: '03',
    title: 'Design',
    desc: 'We create what works. Every pixel serves a purpose. Every interaction matters.',
    image: '/process_design.png',
    color: 'rgba(200,255,0,0.9)',
    glow: 'rgba(200,255,0,0.25)',
    border: 'rgba(200,255,0,0.35)',
  },
  {
    number: '04',
    title: 'Build',
    desc: 'We code with care. Clean architecture, fast performance, built to last.',
    image: '/process_build.png',
    color: 'rgba(34,211,238,0.9)',
    glow: 'rgba(34,211,238,0.25)',
    border: 'rgba(34,211,238,0.35)',
  },
  {
    number: '05',
    title: 'Test & Launch',
    desc: 'We verify everything. Rigorous testing ensures your site performs under pressure.',
    image: '/process_test.png',
    color: 'rgba(52,211,153,0.9)',
    glow: 'rgba(52,211,153,0.25)',
    border: 'rgba(52,211,153,0.35)',
  },
];

/* ─── PROCESS CARD ──────────────────────────────────── */
const ProcessCard = ({ step, index, total }) => {
  const { number, title, desc, image, color, glow, border } = step;
  const isLast = index === total - 1;

  return (
    <div className="relative flex flex-col items-center" style={{ flex: '1 1 0%', minWidth: 0 }}>
      {/* Connector line */}
      {!isLast && (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute hidden lg:block"
          style={{
            top: '36px',
            left: '50%',
            width: '100%',
            height: '1px',
            transformOrigin: 'left center',
            background: `linear-gradient(90deg, ${border}, rgba(255,255,255,0.04))`,
            zIndex: 0,
          }}
        />
      )}

      {/* Step dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 + index * 0.12, ease: 'backOut' }}
        className="relative z-10 mb-4 w-[72px] h-[72px] rounded-full flex items-center justify-center font-heading italic font-bold text-lg"
        style={{
          background: `radial-gradient(circle, ${glow} 0%, rgba(6,16,56,0.9) 70%)`,
          border: `1px solid ${border}`,
          boxShadow: `0 0 20px ${glow}`,
          color,
        }}
      >
        {number}
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 + index * 0.13, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06, y: -10, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
        className="group relative w-full rounded-2xl overflow-hidden cursor-default"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid ${border}`,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 4px 30px rgba(0,0,0,0.25)',
          transition: 'box-shadow 0.4s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 16px 60px ${glow}, 0 0 0 1px ${border}`; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 30px rgba(0,0,0,0.25)'; }}
      >
        {/* Shimmer sweep top → bottom */}
        <span
          className="pointer-events-none absolute inset-0 -translate-y-full group-hover:translate-y-full transition-transform duration-700 z-10"
          style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)' }}
        />

        {/* Illustration image */}
        <div className="relative overflow-hidden" style={{ height: '180px', background: 'rgba(6,16,56,0.6)' }}>
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            style={{ opacity: 0.9 }}
          />
          {/* Color tint overlay */}
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(180deg, transparent 40%, rgba(6,16,56,0.85) 100%)` }}
          />
        </div>

        {/* Text content */}
        <div className="p-5">
          <h3 className="font-heading italic text-white text-lg mb-1 leading-tight">{title}</h3>
          <div className="w-7 h-[1px] mb-3 transition-all duration-500 group-hover:w-14" style={{ background: color }} />
          <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{desc}</p>
        </div>
      </motion.div>
    </div>
  );
};

/* ─── MAIN SECTION ──────────────────────────────────── */
const ProcessSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      id="process"
      className="relative overflow-hidden py-32 px-4 md:px-10 lg:px-20"
      style={{ background: '#061038' }}
    >
      {/* Ambient blobs */}
      <div className="absolute top-0 left-0 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.09) 0%, transparent 70%)', filter: 'blur(80px)', transform: 'translate(-30%,-30%)' }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(200,255,0,0.06) 0%, transparent 70%)', filter: 'blur(80px)', transform: 'translate(20%,20%)' }} />

      {/* Noise */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/asfalt-dark.png")' }} />

      <div className="relative z-10 max-w-[1300px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="font-body text-xs uppercase tracking-[0.35em] mb-5 inline-flex items-center gap-3" style={{ color: '#C8FF00' }}>
            <span className="inline-block w-8 h-[1px] bg-[#C8FF00]" />
            Our Process
            <span className="inline-block w-8 h-[1px] bg-[#C8FF00]" />
          </p>
          <h2 className="font-heading italic text-white text-4xl md:text-5xl lg:text-6xl tracking-[-1.5px] mb-6 leading-[1.05]">
            How we <span className="gold-text">work with you</span>
          </h2>
          <p className="font-body text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.5)' }}>
            From discovery to launch, we move with intention. No shortcuts, no surprises.
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <motion.button
              whileHover={{ y: -3 }}
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-bold text-sm uppercase tracking-[0.18em] overflow-hidden text-black"
              style={{ background: '#C8FF00', boxShadow: '0 4px 24px rgba(200,255,0,0.25)' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 8px 40px rgba(200,255,0,0.45)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 4px 24px rgba(200,255,0,0.25)')}
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
              <span className="relative z-10">Schedule</span>
            </motion.button>

            <motion.button
              whileHover={{ x: 4 }}
              className="group inline-flex items-center gap-1 font-body font-semibold text-sm uppercase tracking-[0.18em] transition-colors duration-300"
              style={{ color: 'rgba(255,255,255,0.5)' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
            >
              Learn
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>
          </div>
        </motion.div>

        {/* ── Desktop: 5 cards horizontal ── */}
        <div ref={ref} className="hidden lg:flex gap-5 items-start">
          {steps.map((step, i) => (
            <ProcessCard key={i} step={step} index={i} total={steps.length} />
          ))}
        </div>

        {/* ── Tablet: 2-col grid ── */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-6">
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
              <ProcessCard step={step} index={i} total={steps.length} />
            </motion.div>
          ))}
        </div>

        {/* ── Mobile: single col ── */}
        <div className="flex md:hidden flex-col gap-5">
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }}>
              <div className="group relative rounded-2xl overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${step.border}`, backdropFilter: 'blur(12px)' }}>
                <div className="relative overflow-hidden" style={{ height: '160px' }}>
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover" style={{ opacity: 0.9 }} />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(6,16,56,0.85) 100%)' }} />
                </div>
                <div className="p-5">
                  <span className="font-heading italic text-2xl font-bold block mb-1" style={{ color: step.color, opacity: 0.3 }}>{step.number}</span>
                  <h3 className="font-heading italic text-white text-lg mb-2">{step.title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;
