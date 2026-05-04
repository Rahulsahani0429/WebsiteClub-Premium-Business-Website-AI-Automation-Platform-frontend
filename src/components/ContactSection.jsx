import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Globe, ChevronRight } from 'lucide-react';

const GOLD = '#FDB514';

const ContactSection = () => {
  return (
    <section id="contact" className="relative w-full py-24 lg:py-32 overflow-hidden" style={{ background: '#050505' }}>
      
      {/* ─── Background Elements ────────────────────────────────────── */}
      
      {/* Cinematic Earth Globe (Left Bottom) */}
      <div className="absolute -bottom-24 -left-48 w-[600px] h-[600px] pointer-events-none z-0 opacity-80">
        <div className="relative w-full h-full">
          {/* Base Globe Glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#050505] via-[#0A1C2C] to-[#16304D] shadow-[0_0_100px_rgba(22,48,77,0.5)]" />
          
          {/* Gold Network Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full p-12 opacity-40 rotate-12" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="none" stroke={GOLD} strokeWidth="0.1" strokeDasharray="1 2" />
            <path d="M10,50 Q30,20 50,50 T90,50" fill="none" stroke={GOLD} strokeWidth="0.15" />
            <path d="M20,30 Q50,60 80,30" fill="none" stroke={GOLD} strokeWidth="0.1" />
            <path d="M20,70 Q50,40 80,70" fill="none" stroke={GOLD} strokeWidth="0.1" />
            {/* Glowing Nodes */}
            {[
              {x:20, y:30}, {x:50, y:50}, {x:80, y:30}, 
              {x:10, y:50}, {x:90, y:50}, {x:20, y:70}, {x:80, y:70}
            ].map((node, i) => (
              <circle key={i} cx={node.x} cy={node.y} r="0.8" fill={GOLD}>
                <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + i}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </svg>

          {/* Inner Globe Light Reflection */}
          <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(253,181,20,0.1)_0%,transparent_60%)]" />
        </div>
      </div>

      {/* Floating Gold Dust / Particles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none opacity-20">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(253,181,20,0.4)_0%,transparent_70%)] blur-[100px]" />
      </div>

      {/* ─── Main Content Area ──────────────────────────────────────── */}
      <div className="max-w-[1300px] mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-xs font-bold text-[#FDB514] tracking-[0.4em] uppercase mb-4"
          >
            We'd Love To Hear From You
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading italic text-5xl md:text-7xl lg:text-8xl text-white tracking-tight mb-6"
          >
            Get In <span style={{ color: GOLD }}>Touch</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/60 text-sm md:text-base max-w-xl mx-auto font-body leading-relaxed"
          >
            Have a project in mind or want to discuss how we can help 
            bring your ideas to life? Let's connect.
          </motion.p>
        </div>

        {/* Ornate Frame Container */}
        <div className="relative p-1 md:p-8 lg:p-12">
          {/* Custom Decorative Corners Border */}
          <div className="absolute inset-0 border border-[#FDB514]/20 rounded-[2rem] pointer-events-none" />
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#FDB514]/60 rounded-tl-[2rem]" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#FDB514]/60 rounded-tr-[2rem]" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#FDB514]/60 rounded-bl-[2rem]" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#FDB514]/60 rounded-br-[2rem]" />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Side: Contact Info */}
            <div className="lg:col-span-4 flex flex-col gap-10">
              
              {/* Contact Cards */}
              {[
                { label: 'EMAIL US', value: 'hello@websiteclub.com', icon: <Mail />, desc: 'Send us a message' },
                { label: 'CALL US', value: '+91 98765 43210', icon: <Phone />, desc: 'Mon - Fri, 9am - 6pm' },
                { label: 'OUR LOCATION', value: 'India / Remote Worldwide', icon: <MapPin />, desc: 'Serving global clients' },
                { label: 'WORKING HOURS', value: 'Mon - Sat, 9am - 2pm', icon: <Clock />, desc: 'Standard business hours' }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden transition-all duration-500 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
                    {/* 3D Gold Icon Style */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FDB514] via-[#A67C00] to-[#FDB514] opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-[1px] bg-[#050505] rounded-[15px]" />
                    <div className="relative text-[#FDB514] group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[#FDB514] tracking-widest uppercase mb-1">{item.label}</p>
                    <h4 className="text-white text-lg font-medium font-body leading-none mb-1">{item.value}</h4>
                    <p className="text-white/40 text-[11px] font-body">{item.desc}</p>
                  </div>
                </motion.div>
              ))}

            </div>

            {/* Right Side: Contact Form */}
            <div className="lg:col-span-8">
              <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 lg:p-10 shadow-2xl relative">
                {/* Subtle Inner Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FDB514]/5 to-transparent pointer-events-none" />
                
                <form className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Form Fields */}
                  <div className="space-y-2">
                    <label className="text-xs font-body text-white/60 ml-1">Your Name *</label>
                    <input 
                      type="text" placeholder="Enter your name"
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none focus:border-[#FDB514]/60 focus:shadow-[0_0_15px_rgba(253,181,20,0.15)] transition-all placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-body text-white/60 ml-1">Work Email *</label>
                    <input 
                      type="email" placeholder="Enter your email"
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none focus:border-[#FDB514]/60 focus:shadow-[0_0_15px_rgba(253,181,20,0.15)] transition-all placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-body text-white/60 ml-1">Phone (Optional)</label>
                    <input 
                      type="text" placeholder="Enter your phone number"
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none focus:border-[#FDB514]/60 focus:shadow-[0_0_15px_rgba(253,181,20,0.15)] transition-all placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-body text-white/60 ml-1">Company / Website *</label>
                    <input 
                      type="text" placeholder="Enter company or website"
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none focus:border-[#FDB514]/60 focus:shadow-[0_0_15px_rgba(253,181,20,0.15)] transition-all placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-body text-white/60 ml-1">Select a Service *</label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none focus:border-[#FDB514]/60 transition-all appearance-none">
                      <option className="bg-[#050505]">Select a Service</option>
                      <option className="bg-[#050505]">Website Design</option>
                      <option className="bg-[#050505]">Web Development</option>
                      <option className="bg-[#050505]">Brand Identity</option>
                      <option className="bg-[#050505]">Landing Pages & Funnels</option>
                      <option className="bg-[#050505]">E-Commerce Design</option>
                      <option className="bg-[#050505]">Website Redesign</option>
                    </select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-body text-white/60 ml-1">Project Details *</label>
                    <textarea 
                      rows="4" placeholder="Describe your project and goals..."
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-body focus:outline-none focus:border-[#FDB514]/60 focus:shadow-[0_0_15px_rgba(253,181,20,0.15)] transition-all placeholder:text-white/20 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="md:col-span-2 pt-4">
                    <button className="w-full h-16 bg-gradient-to-r from-[#FDB514] via-[#A67C00] to-[#FDB514] rounded-2xl flex items-center justify-center gap-3 text-black font-bold text-lg group overflow-hidden relative shadow-[0_10px_30px_rgba(253,181,20,0.3)] hover:shadow-[0_15px_40px_rgba(253,181,20,0.5)] transition-all active:scale-95">
                      {/* Shine Effect */}
                      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                      
                      <span>SEND MESSAGE</span>
                      <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                        <Send className="w-4 h-4" />
                      </div>
                    </button>
                    <p className="text-center text-[10px] text-white/30 mt-4 uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-[#FDB514]" />
                      Your information is 100% secure and confidential
                      <div className="w-1 h-1 rounded-full bg-[#FDB514]" />
                    </p>
                  </div>

                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
