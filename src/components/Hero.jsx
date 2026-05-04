import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Clock, Globe } from 'lucide-react';
import Navbar from './Navbar';
import BlurText from './BlurText';

const GOLD = '#FDB514';
const GOLD_LIGHT = '#FDE08B';
const BG = '#050505';

/* ─── Massive Bottom Earth Effect ────────────────────────── */
const MassiveEarth = () => {
  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200vw] md:w-[150vw] lg:w-[120vw] h-[800px] pointer-events-none overflow-hidden z-0 flex items-end justify-center">
      
      {/* Background glow behind earth */}
      <motion.div 
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-[#FDB514] blur-[150px] opacity-40 rounded-full"
      />

      {/* The Earth Curve */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-[600px] rounded-[100%] border-t-[3px] shadow-[0_-30px_100px_rgba(253,181,20,0.4)]"
        style={{
          borderColor: 'rgba(253,181,20,0.8)',
          background: 'radial-gradient(ellipse at center top, rgba(20,15,5,1) 0%, rgba(5,5,5,1) 60%)',
          transform: 'translateY(50%)'
        }}
      >
        {/* Orbital Rings */}
        <div className="absolute top-[-30px] left-[5%] right-[5%] h-[600px] rounded-[100%] border-t border-[#FDB514]/30" />
        <div className="absolute top-[-60px] left-[10%] right-[10%] h-[600px] rounded-[100%] border-t border-[#FDB514]/10" />

        {/* Earth Surface Texture (Stardust / Grid illusion) */}
        <div 
          className="absolute inset-0 opacity-20 rounded-[100%]"
          style={{
            backgroundImage: `linear-gradient(rgba(253,181,20,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(253,181,20,0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: 'center',
            transform: 'perspective(1000px) rotateX(75deg) scale(2)',
            transformOrigin: 'top center',
          }}
        />
        
        {/* Top Edge Highlight */}
        <div className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-[#FDB514]/20 to-transparent rounded-[100%]" />
      </motion.div>
    </div>
  );
};

/* ─── Hero Component ─────────────────────────────────────── */
const Hero = () => {
  return (
    <section id="home" className="relative w-full min-h-[100svh] overflow-hidden flex flex-col pt-24 pb-8" style={{ background: BG }}>
      {/* Navigation */}
      <Navbar />

      {/* Starry Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="stars" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle fill="#FDE08B" cx="10" cy="10" r="1.5" opacity="0.8"/>
              <circle fill="#FDB514" cx="40" cy="40" r="1" opacity="0.4"/>
              <circle fill="#ffffff" cx="80" cy="20" r="0.5" opacity="0.6"/>
              <circle fill="#FDE08B" cx="30" cy="80" r="2" opacity="0.5"/>
              <circle fill="#FDB514" cx="70" cy="70" r="1.5" opacity="0.7"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stars)" />
        </svg>
      </div>

      {/* Massive Earth */}
      <MassiveEarth />

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 flex flex-col flex-1 mt-12 md:mt-24">
        
        {/* Top Text Content */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: "easeOut", duration: 0.8 }}
            className="border border-[#FDB514]/30 bg-[#FDB514]/5 backdrop-blur-md rounded-full p-1 pl-1 pr-4 flex items-center gap-3 mb-8 shadow-[0_0_20px_rgba(253,181,20,0.1)]"
          >
            <span className="bg-gradient-to-r from-[#FDB514] to-[#FDE08B] text-black px-4 py-1.5 text-xs font-bold rounded-full font-body uppercase tracking-wider">New</span>
            <span className="text-sm text-white/90 font-body">Premium Web Design Studio Established 2016</span>
          </motion.div>

          <BlurText 
            text="We Build Websites That Win" 
            className="text-6xl md:text-8xl lg:text-[7rem] font-heading italic text-white leading-[0.95] max-w-4xl justify-center tracking-tight mb-8 drop-shadow-2xl" 
            highlightWords={["Websites", "That", "Win"]}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: "easeOut", duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-white/70 max-w-2xl font-body font-light leading-relaxed mb-10"
          >
            Premium web design and development studio. We communicate authority, craft, and intelligence through considered editorial experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: "easeOut", duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
          >
            <button className="w-full sm:w-auto bg-gradient-to-r from-[#FDB514] to-[#FDE08B] text-black px-8 py-4 rounded-full font-bold font-body flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(253,181,20,0.3)] hover:shadow-[0_0_50px_rgba(253,181,20,0.6)] transition-all hover:-translate-y-1">
              Start Your Project <ArrowUpRight className="h-5 w-5" />
            </button>
            
            <button className="w-full sm:w-auto border border-white/20 bg-white/5 backdrop-blur-xl text-white px-8 py-4 rounded-full font-medium font-body flex items-center justify-center gap-3 hover:bg-white/10 hover:border-white/40 transition-all hover:-translate-y-1 shadow-lg">
              View Showreel <Play className="h-4 w-4" fill="currentColor" />
            </button>
          </motion.div>
        </div>

        {/* Floating Stats over Earth */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ease: "easeOut", duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-auto mb-10 pt-20"
        >
          <div className="border border-[#FDB514]/30 bg-black/60 backdrop-blur-xl p-6 w-full sm:w-[260px] rounded-3xl flex items-center gap-5 shadow-[0_10px_40px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-12 h-12 rounded-full border border-[#FDB514]/40 bg-[#FDB514]/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Clock className="text-[#FDB514] h-6 w-6" />
            </div>
            <div className="text-left">
              <div className="font-heading italic text-white text-4xl tracking-tight leading-none mb-1">120+</div>
              <div className="text-xs text-white/50 font-body uppercase tracking-wider">Projects Delivered</div>
            </div>
          </div>
          
          <div className="border border-[#FDB514]/30 bg-black/60 backdrop-blur-xl p-6 w-full sm:w-[260px] rounded-3xl flex items-center gap-5 shadow-[0_10px_40px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-12 h-12 rounded-full border border-[#FDB514]/40 bg-[#FDB514]/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Globe className="text-[#FDB514] h-6 w-6" />
            </div>
            <div className="text-left">
              <div className="font-heading italic text-white text-4xl tracking-tight leading-none mb-1">98%</div>
              <div className="text-xs text-white/50 font-body uppercase tracking-wider">Client Retention</div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Tech Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: "easeOut", duration: 1, delay: 1.2 }}
          className="flex flex-col items-center gap-6 mt-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#FDB514] shadow-[0_0_10px_#FDB514]" />
            <span className="text-white/60 font-body text-xs md:text-sm uppercase tracking-widest">
              Powered by industry-leading technologies
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
            {['Figma', 'Webflow', 'React', 'Next.js', 'Shopify'].map(tech => (
              <div key={tech} className="flex items-center gap-2 group cursor-pointer">
                {/* Simulated minimal icons for the tech stack */}
                <div className="w-6 h-6 border border-white/20 rounded-md flex items-center justify-center group-hover:border-[#FDB514] transition-colors">
                  <span className="font-heading italic text-xs text-white group-hover:text-[#FDB514]">{tech[0]}</span>
                </div>
                <span className="font-heading italic text-white text-xl md:text-2xl tracking-tight group-hover:text-[#FDB514] transition-colors">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
