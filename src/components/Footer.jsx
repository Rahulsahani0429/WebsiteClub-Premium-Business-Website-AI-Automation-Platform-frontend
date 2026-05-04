import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Twitter, ArrowUpRight, Globe } from 'lucide-react';

/* ─── Gold Token ─────────────────────────────────────────── */
const GOLD       = '#FDB514';
const GOLD_LIGHT = '#FDE08B';
const GOLD_DIM   = '#A67300';
const BG         = '#050505';

/* ─── Particle Canvas ─────────────────────────────────────── */
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    for (let i = 0; i < 90; i++) {
      particles.push({
        x:     Math.random() * canvas.width,
        y:     Math.random() * canvas.height,
        r:     Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.7 + 0.15,
        dx:    (Math.random() - 0.5) * 0.25,
        dy:    (Math.random() - 0.5) * 0.25,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        p.pulse += 0.02;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        glow.addColorStop(0, `rgba(212,168,83,${p.alpha + Math.sin(p.pulse) * 0.15})`);
        glow.addColorStop(1, 'rgba(212,168,83,0)');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,199,107,${p.alpha + Math.sin(p.pulse) * 0.2})`;
        ctx.fill();
      });

      // Connect nearby particles with gold threads
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(212,168,83,${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

/* ─── Animated Gold Wave ─────────────────────────────────── */
const GoldWave = () => (
  <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none" style={{ zIndex: 2 }}>
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="absolute w-[200%] h-full"
      style={{ top: '5%', animation: 'waveScroll 18s linear infinite' }}
    >
      <defs>
        <linearGradient id="waveGold1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor={GOLD_DIM}   stopOpacity="0" />
          <stop offset="30%"  stopColor={GOLD}        stopOpacity="0.55" />
          <stop offset="55%"  stopColor={GOLD_LIGHT}  stopOpacity="0.85" />
          <stop offset="75%"  stopColor={GOLD}        stopOpacity="0.55" />
          <stop offset="100%" stopColor={GOLD_DIM}   stopOpacity="0" />
        </linearGradient>
        <linearGradient id="waveGold2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor={GOLD_DIM}   stopOpacity="0" />
          <stop offset="40%"  stopColor={GOLD}        stopOpacity="0.35" />
          <stop offset="60%"  stopColor={GOLD_LIGHT}  stopOpacity="0.55" />
          <stop offset="100%" stopColor={GOLD_DIM}   stopOpacity="0" />
        </linearGradient>
        <filter id="waveBlur">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {/* glow underlay */}
      <path
        d="M0,180 C200,100 400,260 600,180 C800,100 1000,260 1200,180 C1300,140 1380,160 1440,140 L1440,240 C1380,220 1300,200 1200,220 C1000,260 800,140 600,220 C400,300 200,140 0,240Z"
        fill="url(#waveGold1)"
        filter="url(#waveBlur)"
        opacity="0.6"
      />
      {/* sharp edge */}
      <path
        d="M0,180 C200,100 400,260 600,180 C800,100 1000,260 1200,180 C1300,140 1380,160 1440,140"
        fill="none"
        stroke="url(#waveGold1)"
        strokeWidth="2.5"
      />
      {/* second wave */}
      <path
        d="M0,210 C180,140 360,290 540,210 C720,130 900,290 1080,210 C1260,130 1380,190 1440,170"
        fill="none"
        stroke="url(#waveGold2)"
        strokeWidth="1.5"
        opacity="0.6"
      />
    </svg>
    {/* Second wave scrolling opposite for depth */}
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="absolute w-[200%] h-full"
      style={{ top: '20%', right: 0, animation: 'waveScrollRev 24s linear infinite' }}
    >
      <path
        d="M0,160 C220,80 440,250 660,160 C880,70 1100,240 1320,160 C1380,140 1420,150 1440,145"
        fill="none"
        stroke={`${GOLD}55`}
        strokeWidth="1.2"
      />
    </svg>

    <style>{`
      @keyframes waveScroll    { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
      @keyframes waveScrollRev { from { transform: translateX(-50%); } to { transform: translateX(0); } }
    `}</style>
  </div>
);

/* ─── Social Icon Button ─────────────────────────────────── */
const SocialBtn = ({ icon, label, href = '#' }) => (
  <motion.a
    href={href}
    aria-label={label}
    whileHover={{ scale: 1.15 }}
    className="w-10 h-10 rounded-full flex items-center justify-center text-black transition-colors"
    style={{
      background: `linear-gradient(135deg, ${GOLD_LIGHT}, ${GOLD})`,
      boxShadow: `0 2px 10px ${GOLD}66`
    }}
  >
    {icon}
  </motion.a>
);

/* ─── Nav Card ───────────────────────────────────────────── */
const NavCard = ({ icon, title, links }) => (
  <motion.div
    whileHover={{ y: -6, boxShadow: `0 8px 40px ${GOLD}33` }}
    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    className="rounded-[1.2rem] overflow-hidden flex-1 min-w-[190px] flex flex-col"
    style={{ border: `1px solid ${GOLD}66` }}
  >
    {/* Card header - Solid Gold */}
    <div
      className="flex flex-col items-start px-6 pt-6 pb-4"
      style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})` }}
    >
      <div className="flex items-center gap-3 w-full mb-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-black"
          style={{ background: `rgba(0,0,0,0.1)`, border: `1px solid rgba(0,0,0,0.2)` }}
        >
          {icon}
        </div>
        <span
          className="font-body font-bold text-sm uppercase tracking-[0.1em]"
          style={{ color: '#111' }}
        >
          {title}
        </span>
      </div>
      <div className="w-full h-[2px] rounded-full bg-black/20" />
    </div>

    {/* Links - Dark Body */}
    <div className="px-6 py-6 flex flex-col gap-4 flex-1" style={{ background: '#0a0a0a' }}>
      <div className="relative flex flex-col gap-4">
        {/* Vertical dotted line */}
        <div className="absolute left-[3.5px] top-2 bottom-2 w-[1px]" style={{ background: `repeating-linear-gradient(to bottom, ${GOLD}55 0, ${GOLD}55 2px, transparent 2px, transparent 6px)` }} />
        
        {links.map((link) => (
          <div key={link} className="flex items-center gap-4 group z-10">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: GOLD }}
            />
            <a
              href="#"
              className="font-body text-sm text-white/80 group-hover:text-white transition-colors duration-300"
            >
              {link}
            </a>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

/* ─── Main Footer ────────────────────────────────────────── */
const Footer = () => {
  return (
    <footer
      className="relative w-full overflow-hidden"
      style={{ background: BG }}
    >
      {/* Particle network */}
      <ParticleCanvas />

      {/* Animated gold waves */}
      <GoldWave />

      {/* Ambient gold glow left */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '-10%', top: '30%',
          width: 500, height: 500,
          background: `radial-gradient(circle, ${GOLD}18 0%, transparent 70%)`,
          filter: 'blur(60px)',
          zIndex: 1,
        }}
      />
      {/* Ambient gold glow right */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: '-5%', top: '10%',
          width: 400, height: 400,
          background: `radial-gradient(circle, ${GOLD}12 0%, transparent 70%)`,
          filter: 'blur(80px)',
          zIndex: 1,
        }}
      />

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-20 pb-10">

        {/* ── CTA Row ── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 pb-16" style={{ borderBottom: `1px solid ${GOLD}22` }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-heading italic text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1] mb-3"
              style={{
                background: `linear-gradient(90deg, #fff 0%, ${GOLD_LIGHT} 60%, ${GOLD} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Are you ready?
            </motion.h2>
            {/* gold underline */}
            <div className="w-20 h-[2px] mb-4" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-body text-base md:text-lg text-white/60 max-w-md"
            >
              Let's build a website that actually grows your business.
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -4, boxShadow: `0 0 40px ${GOLD}55` }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative px-10 py-4 rounded-full font-body font-bold text-sm uppercase tracking-[0.25em] flex items-center gap-3 overflow-hidden flex-shrink-0"
            style={{
              background: 'transparent',
              border: `1.5px solid ${GOLD}`,
              color: GOLD_LIGHT,
            }}
          >
            {/* shimmer */}
            <span
              className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
              style={{
                background: `linear-gradient(90deg, transparent, ${GOLD}44, transparent)`,
              }}
            />
            <span className="relative z-10">Get Started</span>
            <ArrowUpRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </motion.button>
        </div>

        {/* ── Main Grid ── */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-14">

          {/* Left: Brand */}
          <div className="lg:w-[260px] flex-shrink-0">
            {/* Logo mark */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center font-heading italic text-xl"
                style={{
                  background: `linear-gradient(135deg, ${GOLD}33, ${GOLD}11)`,
                  border: `1.5px solid ${GOLD}66`,
                  color: GOLD_LIGHT,
                }}
              >
                W
              </div>
              <span className="font-heading italic text-2xl text-white tracking-tight">
                WebsiteClub
              </span>
            </div>

            <p className="font-body text-sm text-white/50 leading-relaxed mb-8 max-w-[220px]">
              We design and build digital experiences that help brands grow, stand out, and make an impact.
            </p>

            {/* Social icons capsule */}
            <div className="inline-flex items-center gap-3 p-2 rounded-full" style={{ border: `1px solid ${GOLD}66`, background: 'rgba(20,15,5,0.6)' }}>
              <SocialBtn label="Twitter"   icon={<Twitter   className="w-[18px] h-[18px]" />} />
              <SocialBtn label="Instagram" icon={<Instagram className="w-[18px] h-[18px]" />} />
              <SocialBtn label="Telegram" icon={
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.62-.2-1.12-.31-1.09-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
              } />
              <SocialBtn label="LinkedIn"  icon={<Linkedin  className="w-[18px] h-[18px]" />} />
              <SocialBtn label="Facebook" icon={
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3 10.5h-1.5v7H11v-7H9.5v-2H11V9c0-1.5.8-2.5 2.5-2.5h1.5v2h-1c-.5 0-.5.2-.5.5v1.5h2l-.5 2z"/>
                </svg>
              } />
            </div>
          </div>

          {/* Right: 3 Glass Cards */}
          <div className="flex flex-col sm:flex-row gap-5 flex-1 flex-wrap">
            <NavCard
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
                </svg>
              }
              title="Services"
              links={['Web Design', 'Web Development', 'Brand Identity', 'UI/UX Design']}
            />
            <NavCard
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                </svg>
              }
              title="Company"
              links={['About Us', 'Our Work', 'Process', 'Blog', 'Pricing']}
            />
            <NavCard
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              }
              title="Contact"
              links={['Contact Form', 'Support Portal', 'Live Chat', 'Knowledge Base']}
            />
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-5 pt-8"
          style={{ borderTop: `1px solid ${GOLD}22` }}
        >
          {/* Legal links */}
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Service', 'Cookies Policy'].map((item, i, arr) => (
              <React.Fragment key={item}>
                <a
                  href="#"
                  className="font-body text-xs text-white/35 hover:text-[#D4A853] transition-colors tracking-wide"
                >
                  {item}
                </a>
                {i < arr.length - 1 && (
                  <span className="w-[1px] h-3 bg-white/10 flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Center emblem */}
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center relative shadow-lg"
            style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})` }}
          >
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-black" fill="currentColor">
              {/* Gear and Feather simplified icon */}
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.73 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .43-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.49-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6zm4.7-6.5c-.2-.4-.5-.8-.8-1.1l2.2-2.2c.4.3.8.7 1.1 1.1l-2.5 2.2zM8.1 9.1c-.3.4-.6.8-.8 1.1L5.1 8c.3-.4.7-.8 1.1-1.1l1.9 2.2zm-.8 5.8c.2.4.5.8.8 1.1l-2.2 2.2c-.4-.3-.8-.7-1.1-1.1l2.5-2.2zm7.6 1.1c.3-.4.6-.8.8-1.1l2.2 2.2c-.3.4-.7.8-1.1 1.1l-1.9-2.2z"/>
            </svg>
          </div>

          {/* Right meta */}
          <div className="flex items-center gap-5 text-white/25 font-body text-xs uppercase tracking-[0.2em]">
            <span>© {new Date().getFullYear()} WebsiteClub. Handcrafted with Intelligence.</span>
            <span className="w-[1px] h-3 bg-white/10" />
            <Globe className="w-3 h-3" />
            <span>Global Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
