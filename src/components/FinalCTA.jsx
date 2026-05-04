import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section id="contact" className="py-32 bg-[#0A0A0F] relative z-10 px-4 md:px-8 lg:px-16 flex flex-col items-center justify-center text-center overflow-hidden border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10"
      >
        <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-[-3px] mb-10">
          Your Next Website<br/><span className="gold-text">Starts Here.</span>
        </h2>
        <button className="primary-btn px-8 py-4 rounded-full text-lg font-medium font-body flex items-center gap-2 transition-all mx-auto">
          Start a Project <ArrowUpRight className="h-5 w-5" />
        </button>
      </motion.div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full border border-[#D6A84F]/30"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 rounded-full border border-[#D6A84F]/30"></div>
      </div>
    </section>
  );
};

export default FinalCTA;
