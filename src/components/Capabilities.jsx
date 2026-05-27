// Updated Capabilities.jsx — 12 services, same liquid-glass design
import React from 'react';
import { motion } from 'framer-motion';
import FadingVideo from './FadingVideo';

const GOLD = '#FDB514';

const Capabilities = () => {
  const cards = [
    {
      title: "Business Website Design",
      desc: "Custom premium websites that convert. Dark luxury aesthetic, cinematic motion, built for results.",
      tags: ["UI/UX", "Mobile", "Premium", "Fast"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z" />
        </svg>
      )
    },
    {
      title: "Landing Page Design",
      desc: "High-converting single pages engineered to capture leads and drive sales from day one.",
      tags: ["Conversion", "CRO", "Speed", "A/B"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/>
        </svg>
      )
    },
    {
      title: "E-commerce Website",
      desc: "Full-featured online stores with seamless checkout, inventory management and payment gateway.",
      tags: ["Store", "Payment", "Cart", "Secure"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z" />
        </svg>
      )
    },
    {
      title: "Portfolio Website",
      desc: "Stunning showcase websites for creatives, agencies, and professionals that make an impact.",
      tags: ["Creative", "Gallery", "Minimal", "Bold"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 6h-2.18c.07-.44.18-.88.18-1.35C18 2.53 15.48 0 12.35 0 10.8 0 9.38.66 8.36 1.72L7 3.1 5.64 1.72C4.62.66 3.2 0 1.65 0 .74 0 0 .74 0 1.65c0 .36.12.69.32.96L2 4.77V6H0v2h2v12h20V8h2V6h-4zm-8-4c1.65 0 2.65 1 2.65 2.65 0 .35-.04.67-.1.98L10.5 8.7A2.65 2.65 0 0 1 8 6.35C8 4.53 9.76 2 12 2z"/>
        </svg>
      )
    },
    {
      title: "SEO Optimized Website",
      desc: "Rank higher on Google. Every website we build is technically optimized for maximum organic visibility.",
      tags: ["SEO", "Speed", "Schema", "Core Web"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
      )
    },
    {
      title: "MERN Stack Website",
      desc: "Full-stack web apps with MongoDB, Express, React, Node.js. Scalable, fast, production-grade.",
      tags: ["React", "Node.js", "MongoDB", "API"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
        </svg>
      )
    },
    {
      title: "Admin Dashboard Dev",
      desc: "Custom analytics dashboards and admin panels with real-time data, charts, and full CRUD operations.",
      tags: ["Dashboard", "Charts", "CRUD", "Auth"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
        </svg>
      )
    },
    {
      title: "AI Chatbot Integration",
      desc: "24/7 intelligent chatbots that answer queries, qualify leads and automate customer support.",
      tags: ["GPT-4", "24/7", "Leads", "NLP"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
        </svg>
      )
    },
    {
      title: "WhatsApp Bot Integration",
      desc: "Automated WhatsApp bots that handle inquiries, send updates and nurture leads automatically.",
      tags: ["WhatsApp", "API", "Auto", "CRM"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2.05 22l5.43-1.31c1.37.73 2.92 1.14 4.56 1.14 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.87 13.96c-.24.67-1.4 1.3-1.92 1.38-.49.08-1.1.11-1.78-.11a15.7 15.7 0 0 1-1.61-.59c-2.81-1.21-4.65-4.06-4.8-4.25-.14-.2-1.14-1.52-1.14-2.89 0-1.37.72-2.05 .97-2.33.25-.28.55-.35.73-.35l.52.01c.16 0 .39-.06.61.46.24.57.8 1.93.87 2.07.07.14.12.3.02.48-.09.18-.14.29-.28.45l-.42.49c-.14.14-.28.29-.12.57.16.28.71 1.17 1.52 1.9 1.04.92 1.93 1.21 2.2 1.35.28.14.43.12.59-.07.16-.19.68-.79.86-1.07.18-.28.36-.23.61-.14.24.09 1.56.74 1.83.87.27.14.45.21.52.32.06.11.06.66-.18 1.33z"/>
        </svg>
      )
    },
    {
      title: "Voice AI Receptionist",
      desc: "24/7 AI phone receptionist that answers calls, qualifies leads, and books appointments in any language.",
      tags: ["Voice AI", "Multilingual", "24/7", "Calls"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c-4.97 0-9 4.03-9 9v7c0 1.1.9 2 2 2h1v-8H4v-1c0-3.87 3.13-7 7-7s7 3.13 7 7v1h-2v8h1c1.1 0 2-.9 2-2v-7c0-4.97-4.03-9-9-9z"/>
        </svg>
      ),
      highlight: true
    },
    {
      title: "High-Converting Funnel",
      desc: "Complete sales funnels with landing pages, upsells, email sequences and conversion optimization.",
      tags: ["Funnel", "Email", "Sales", "ROI"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
        </svg>
      )
    },
    {
      title: "Website Maintenance",
      desc: "Monthly care plans covering updates, security patches, backups, speed optimization and support.",
      tags: ["Updates", "Backup", "Security", "Support"],
      icon: (
        <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .43-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.49-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="relative w-full bg-primary overflow-hidden flex flex-col">
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col items-center">
        <div className="text-center flex flex-col items-center mb-16">
          <p className="text-sm font-body text-white/80 mb-6 uppercase tracking-wider">// <span className="gold-text">Services</span></p>
          <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
            Everything Under <span className="gold-text">One Roof</span>
          </h2>
          <p className="mt-6 text-white/60 font-body text-base max-w-xl leading-relaxed">
            From design to AI — we build everything your business needs to grow online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-[1400px]">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: "easeOut" }}
              className="liquid-glass rounded-[1.25rem] p-6 min-h-[280px] flex flex-col relative overflow-hidden group cursor-pointer"
              style={card.highlight ? {
                border: `1px solid ${GOLD}66`,
                boxShadow: `0 0 30px ${GOLD}22, inset 0 1px 1px rgba(255,255,255,0.15)`
              } : {}}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[1.25rem]"
                style={{ background: card.highlight ? `radial-gradient(circle at 50% 50%, ${GOLD}11, transparent 70%)` : 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03), transparent 70%)' }} />

              {/* Highlight badge */}
              {card.highlight && (
                <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest font-body"
                  style={{ background: `linear-gradient(90deg, ${GOLD}, #FDE08B)`, color: '#000' }}>
                  NEW
                </div>
              )}

              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 liquid-glass rounded-[0.75rem] flex items-center justify-center flex-shrink-0"
                  style={card.highlight ? { border: `1px solid ${GOLD}44` } : {}}>
                  {card.icon}
                </div>
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[65%]">
                  {card.tags.map(tag => (
                    <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-[10px] text-white/80 font-body whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex-1" />

              <div className="mt-6">
                <h3 className="font-heading italic text-white text-2xl md:text-3xl tracking-[-1px] leading-none"
                  style={card.highlight ? { color: GOLD } : {}}>
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-white/70 font-body font-light leading-snug">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA below services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <button
            onClick={() => document.getElementById('voice-ai')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-10 py-4 rounded-full font-body font-bold text-sm uppercase tracking-[0.2em] flex items-center gap-3 overflow-hidden transition-all duration-300"
            style={{
              background: `linear-gradient(90deg, ${GOLD}, #FDE08B)`,
              color: '#000',
              boxShadow: `0 0 30px ${GOLD}44`
            }}
          >
            <span>Talk to Our AI Receptionist</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2c-4.97 0-9 4.03-9 9v7c0 1.1.9 2 2 2h1v-8H4v-1c0-3.87 3.13-7 7-7s7 3.13 7 7v1h-2v8h1c1.1 0 2-.9 2-2v-7c0-4.97-4.03-9-9-9z"/>
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Capabilities;
