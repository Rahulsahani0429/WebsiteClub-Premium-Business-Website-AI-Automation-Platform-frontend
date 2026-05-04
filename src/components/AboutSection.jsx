import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Diamond, Handshake, Rocket, Target } from 'lucide-react';

/* ─── Constants ───────────────────────────────────────────── */
const GOLD = '#FDB514';
const GOLD_LIGHT = '#FDE08B';
const BG = '#0B1C2C';

/* ─── Subtle Particle Canvas (Top Right) ──────────────────── */
const ParticleCanvasTopRight = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
        dx: (Math.random() - 0.5) * 0.15,
        dy: (Math.random() - 0.5) * 0.15,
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

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253,181,20,${p.alpha + Math.sin(p.pulse) * 0.3})`;
        ctx.fill();
      });

      // Connect nearby
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(253,181,20,${0.15 * (1 - dist / 80)})`;
            ctx.lineWidth = 0.5;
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
    <div className="absolute top-0 right-0 w-[600px] h-[500px] pointer-events-none opacity-60 z-0">
      <canvas ref={canvasRef} className="w-full h-full" />
      {/* Mask to fade out edges smoothly */}
      <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-[#0B1C2C]/50 to-[#0B1C2C]" />
    </div>
  );
};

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
        <linearGradient id="waveGoldOurStory" x1="0%" y1="0%" x2="100%" y2="0%">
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
        fill="url(#waveGoldOurStory)"
        opacity="0.15"
      />
      {/* Wave Line */}
      <path
        d="M0,220 C200,100 400,320 600,220 C800,120 1000,320 1200,220 C1300,170 1380,190 1440,170"
        fill="none"
        stroke="url(#waveGoldOurStory)"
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

/* ─── Main Component ──────────────────────────────────────── */
const AboutSection = () => {
  const values = [
    { 
      title: "Craft", 
      desc: "We obsess over the details that others ignore.",
      icon: <Diamond className="w-6 h-6" />
    },
    { 
      title: "Honesty", 
      desc: "No jargon, no fluff — just transparent partnership.",
      icon: <Handshake className="w-6 h-6" />
    },
    { 
      title: "Speed", 
      desc: "Performance is a design feature, not an afterthought.",
      icon: <Rocket className="w-6 h-6" />
    },
    { 
      title: "Impact", 
      desc: "We build websites that actually win business.",
      icon: <Target className="w-6 h-6" />
    }
  ];

  return (
    <section 
      id="about" 
      className="relative w-full py-28 lg:py-36 overflow-hidden border-t border-white/5"
      style={{ background: `linear-gradient(180deg, #0A0A0F 0%, ${BG} 40%, ${BG} 100%)` }}
    >
      {/* Backgrounds & Animations */}
      <ParticleCanvasTopRight />
      <GoldWaveBottom />
      
      {/* Ambient center glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none z-0"
        style={{ 
          background: `radial-gradient(circle, ${GOLD}0A 0%, transparent 70%)`,
          filter: 'blur(80px)'
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* ── Top Header ── */}
        <div className="text-center mb-24 flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-body tracking-[0.3em] uppercase mb-6"
            style={{ color: GOLD_LIGHT }}
          >
            // Our Story
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-white text-5xl md:text-6xl lg:text-7xl mb-8 tracking-tight"
          >
            Obsessed With <span className="gold-text">Craft Since 2016.</span>
          </motion.h2>
          
          {/* Subtle gold divider line under heading */}
          <div className="w-[1px] h-12 mb-8 bg-gradient-to-b from-[#FDB514] to-transparent opacity-50" />

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 font-body font-light leading-relaxed max-w-3xl"
          >
            WebsiteClub is a premium digital studio focused on design and technology. 
            We build websites that are not just digital brochures but powerful experiences 
            that communicate authority, trust, and performance.
          </motion.p>
        </div>

        {/* ── 2-Column Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left: Values Grid */}
          <div className="lg:col-span-5 flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 w-full border border-white/5 rounded-3xl overflow-hidden bg-white/[0.01] backdrop-blur-sm relative">
              {/* Inner cross grid lines */}
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent hidden sm:block" />
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent hidden sm:block" />

              {values.map((val, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 group relative"
                >
                  {/* Subtle hover glow behind card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FDB514]/0 to-[#FDB514]/0 group-hover:from-[#FDB514]/5 group-hover:to-transparent transition-all duration-500 rounded-3xl" />
                  
                  {/* Icon Circle */}
                  <div 
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-6 relative transition-transform duration-500 group-hover:scale-110"
                    style={{ border: `1px solid ${GOLD}44`, color: GOLD_LIGHT, background: 'rgba(253,181,20,0.05)' }}
                  >
                    {/* Inner gold glow */}
                    <div className="absolute inset-0 rounded-full bg-[#FDB514] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-500" />
                    <div className="relative z-10">{val.icon}</div>
                  </div>
                  
                  <h4 
                    className="font-heading italic text-3xl mb-3 transition-colors duration-300"
                    style={{ color: GOLD_LIGHT }}
                  >
                    {val.title}
                  </h4>
                  <p className="text-sm md:text-base text-white/60 font-body leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                    {val.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Large Image Area */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full h-[600px] rounded-[2rem] overflow-hidden group shadow-2xl"
              style={{ border: `1px solid ${GOLD}33` }}
            >
              {/* Main Photo */}
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                alt="Studio Team" 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Navy Gradient Overlay to match cinematic feel */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1C2C]/90 via-[#0B1C2C]/40 to-transparent mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B1C2C]/80" />

              {/* Wireframe UI overlay illusion */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
              >
                <div 
                  className="w-[80%] h-[60%] border border-[#FDB514]/20 rounded-xl bg-[#0B1C2C]/20 backdrop-blur-sm p-4 transform perspective-1000 rotateY-[-10deg] rotateX-[5deg] scale-110 opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                >
                  <div className="w-full h-8 border-b border-[#FDB514]/20 flex gap-2 items-center mb-4 px-2">
                    <div className="w-2 h-2 rounded-full bg-[#FDB514]/30" />
                    <div className="w-2 h-2 rounded-full bg-[#FDB514]/30" />
                    <div className="w-2 h-2 rounded-full bg-[#FDB514]/30" />
                  </div>
                  <div className="flex gap-4 h-full pb-4">
                    <div className="w-1/3 h-full border border-[#FDB514]/10 rounded bg-[#FDB514]/5" />
                    <div className="w-2/3 flex flex-col gap-4">
                       <div className="w-full h-1/2 border border-[#FDB514]/10 rounded bg-[#FDB514]/5" />
                       <div className="w-full h-1/2 border border-[#FDB514]/10 rounded bg-[#FDB514]/5" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Vintage Stamp Badge */}
              <motion.div 
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute bottom-8 right-8 w-32 h-32 rounded-full flex items-center justify-center backdrop-blur-md"
                style={{ border: `1px dashed ${GOLD}66`, background: 'rgba(253,181,20,0.05)' }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full text-[#FDB514] opacity-80" style={{ animation: 'spin 20s linear infinite' }}>
                  <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                  <text fontSize="11" fontWeight="bold" letterSpacing="2" fill="currentColor">
                    <textPath href="#curve" startOffset="0%">
                      WEBSITE CLUB EST. 2016 •
                    </textPath>
                    <textPath href="#curve" startOffset="50%">
                      WEBSITE CLUB EST. 2016 •
                    </textPath>
                  </text>
                </svg>
                {/* Inner emblem */}
                <div className="absolute w-12 h-12 rounded-full border border-[#FDB514]/30 flex items-center justify-center">
                  <span className="font-heading italic text-lg text-[#FDB514]">W</span>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
};

export default AboutSection;
