import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Zap, Target, MousePointer2, Smartphone, ShieldCheck, UserCheck } from 'lucide-react';

const WhyBrands = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  const features = [
    {
      title: "Premium Visual Design",
      text: "Clean layouts, rich visuals, strong typography, and polished spacing that make your website feel handcrafted, not template-based.",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Conversion-Focused Structure",
      text: "Every section is planned to guide visitors from attention to trust to enquiry, so your website works like a business asset.",
      icon: <Target className="w-6 h-6" />
    },
    {
      title: "Smooth Animations",
      text: "Scroll reveals, hover effects, sliders, and micro-interactions are added carefully to make the experience feel modern and premium.",
      icon: <MousePointer2 className="w-6 h-6" />
    },
    {
      title: "Mobile-First Experience",
      text: "Your website will look sharp and work smoothly on mobile, tablet, and desktop without layout breaking.",
      icon: <Smartphone className="w-6 h-6" />
    },
    {
      title: "Fast & SEO Ready",
      text: "Clean code, optimized images, proper headings, meta setup, and performance-focused structure for better visibility.",
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: "Human-Made Feel",
      text: "We avoid generic AI-template layouts by using custom spacing, asymmetric grids, strong visual rhythm, and branded details.",
      icon: <UserCheck className="w-6 h-6" />
    }
  ];

  return (
    <section className="relative w-full bg-primary py-24 lg:py-32 border-t border-white/5">
      {/* Subtle Noise/Grid Texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/pinstripe-dark.png")' }}>
      </div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '60px 60px' }}>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
          
          {/* Left Sticky Content */}
          <div className="lg:w-1/2 lg:sticky lg:top-[120px] h-fit">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-lime font-body text-sm uppercase tracking-[0.3em] mb-6 inline-block border-b border-lime/30 pb-1">
                // Why Websites Club
              </p>
              <h2 className="font-heading italic text-white text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.85] tracking-[-3px] mb-8">
                Why Brands<br/><span className="gold-text">Choose Us</span>
              </h2>
              <p className="text-white/70 font-body text-lg md:text-xl max-w-md mb-12 leading-relaxed font-light">
                We don’t just design websites. We create premium <span className="gold-text">digital experiences</span> that build trust, improve enquiries, and make your brand look serious.
              </p>
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="group bg-lime text-black px-10 py-5 rounded-full font-body font-bold text-sm uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-white transition-all duration-500 shadow-[0_0_20px_rgba(200,255,0,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              Start Your Project 
              <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>
            </motion.div>
          </div>

          {/* Right Scrolling Feature Cards */}
          <div className="lg:w-1/2 flex flex-col gap-8 lg:gap-12 pb-20">
            {features.map((feature, index) => (
              <FeatureCard 
                key={index} 
                feature={feature} 
                index={index} 
                isActive={activeIndex === index}
                onInView={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ feature, index, isActive, onInView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      onViewportEnter={onInView}
      viewport={{ once: false, amount: 0.7 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative"
    >
      <div className={`liquid-glass rounded-[2.5rem] p-8 lg:p-12 transition-all duration-700 border ${
        isActive 
          ? 'border-lime/60 bg-lime/[0.03] shadow-[0_0_50px_rgba(200,255,0,0.15)] scale-[1.02]' 
          : 'border-white/5 bg-white/[0.01]'
      } group hover:border-white/20`}>
        
        <div className="flex gap-8 items-start">
          <div className={`flex flex-col items-center gap-4 transition-colors duration-500 ${isActive ? 'text-lime' : 'text-white/20'}`}>
             <div className={`p-4 rounded-2xl border transition-all duration-500 ${isActive ? 'border-lime/50 bg-lime/10' : 'border-white/5 bg-white/5'}`}>
                {feature.icon}
             </div>
             <span className="font-heading italic text-2xl">0{index + 1}</span>
          </div>
          
          <div className="flex-1">
            <h3 className={`font-heading italic text-white text-3xl lg:text-4xl mb-5 tracking-tight transition-all duration-500 ${isActive ? 'translate-x-2' : ''}`}>
              {feature.title}
            </h3>
            <p className="text-white/60 font-body text-base lg:text-lg leading-relaxed font-light">
              {feature.text}
            </p>
          </div>
        </div>

        {/* Active Indicator Line */}
        <div className={`absolute bottom-0 left-10 right-10 h-[2px] transition-all duration-700 ${isActive ? 'bg-lime opacity-100 scale-x-100' : 'bg-white/5 opacity-0 scale-x-0'}`} />
      </div>
    </motion.div>
  );
};

export default WhyBrands;
