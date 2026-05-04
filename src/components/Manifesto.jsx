import React from 'react';
import { motion } from 'framer-motion';

const Manifesto = () => {
  return (
    <section id="about" className="py-32 bg-black relative z-10 px-4 md:px-8 lg:px-16 flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <p className="text-sm font-body text-white/60 mb-8 uppercase tracking-widest">// Our Manifesto</p>
        <h2 className="font-heading italic text-white text-4xl md:text-5xl lg:text-7xl leading-tight tracking-[-1px] mb-12">
          "We refuse to build templates. Every brand deserves an editorial experience that commands authority and drives irrational desire."
        </h2>
        <div className="flex items-center justify-center gap-4 text-white/80 font-body">
          <div className="w-12 h-px bg-white/20"></div>
          <span>Founders, Websites Club</span>
          <div className="w-12 h-px bg-white/20"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Manifesto;
