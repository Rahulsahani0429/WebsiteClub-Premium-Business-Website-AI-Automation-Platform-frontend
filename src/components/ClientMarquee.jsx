import React from 'react';
import { motion } from 'framer-motion';
import { Atom, Network, Sparkles, Shield, Triangle, Hexagon, Globe, ChevronLeft, ChevronRight } from 'lucide-react';

const GOLD = '#FDB514';

const ClientMarquee = () => {
  const clients = [
    { name: "Quantum Co", icon: <Atom className="w-5 h-5" /> },
    { name: "Nexus", icon: <Network className="w-5 h-5" /> },
    { name: "Stellar", icon: <Sparkles className="w-5 h-5" /> },
    { name: "Vanguard", icon: <Shield className="w-5 h-5" /> },
    { name: "Apex", icon: <Triangle className="w-5 h-5" /> },
    { name: "ACME Corp", icon: <Hexagon className="w-5 h-5" /> },
    { name: "GlobalTech", icon: <Globe className="w-5 h-5" /> }
  ];

  // Duplicate for seamless loop
  const marqueeItems = [...clients, ...clients, ...clients];

  return (
    <section className="relative py-16 overflow-hidden z-10" style={{ background: '#050505' }}>
      
      {/* Soft Gold Particle Wave Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg width="100%" height="100%" viewBox="0 0 1440 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 200 C360 100 720 300 1080 200 C1440 100 1800 300 2160 200" stroke={GOLD} strokeWidth="0.5" strokeDasharray="2 4" />
          <path d="M-360 220 C0 120 360 320 720 220 C1080 120 1440 320 1800 220" stroke={GOLD} strokeWidth="1" strokeDasharray="1 6" />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative flex flex-col items-center">
        
        {/* Top Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent via-[#FDB514] to-[#FDB514]" />
          <div className="w-1 h-1 rounded-full bg-[#FDB514] shadow-[0_0_8px_#FDB514]" />
          <span className="text-[10px] md:text-xs font-body font-bold text-[#FDB514] tracking-[0.3em] uppercase">
            Trusted by Innovative Companies
          </span>
          <div className="w-1 h-1 rounded-full bg-[#FDB514] shadow-[0_0_8px_#FDB514]" />
          <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent via-[#FDB514] to-[#FDB514]" />
        </div>

        {/* Marquee Container Pill */}
        <div className="relative w-full group">
          {/* Side Arrows (Visual Only) */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-[#FDB514]/30 pointer-events-none">
            <ChevronLeft className="w-6 h-6" />
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-[#FDB514]/30 pointer-events-none">
            <ChevronRight className="w-6 h-6" />
          </div>

          <div 
            className="w-full rounded-full border border-[#FDB514]/30 bg-white/[0.02] backdrop-blur-md relative overflow-hidden flex items-center py-6 shadow-[0_0_30px_rgba(253,181,20,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)]"
          >
            {/* Fade Masks */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />

            {/* Glowing Border Animation */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FDB514] to-transparent opacity-40" />
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FDB514] to-transparent opacity-20" />

            <motion.div 
              className="flex items-center gap-0 w-max"
              animate={{ x: ["0%", "-33.33%"] }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: "linear"
              }}
              whileHover={{ animationPlayState: 'paused' }}
            >
              {marqueeItems.map((client, i) => (
                <div key={i} className="flex items-center gap-0">
                  <div className="flex items-center gap-4 px-12 md:px-16 lg:px-20">
                    <div className="text-[#FDB514] opacity-80">{client.icon}</div>
                    <span className="text-white font-heading italic text-xl md:text-2xl tracking-tight whitespace-nowrap">
                      {client.name}
                    </span>
                  </div>
                  {/* Vertical Divider */}
                  <div className="h-8 w-[1px] bg-gradient-to-b from-transparent via-[#FDB514]/20 to-transparent" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientMarquee;
