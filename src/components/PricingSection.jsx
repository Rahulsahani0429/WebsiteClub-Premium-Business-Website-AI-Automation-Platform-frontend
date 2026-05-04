import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';

const plans = {
  monthly: [
    {
      name: 'Basic',
      price: '$4.99',
      period: '/month',
      ribbon: null,
      popular: false,
      features: [
        { text: 'Basic website setup', included: true },
        { text: 'Mobile responsive', included: true },
        { text: 'Email support', included: true },
        { text: 'Advanced animations', included: false },
        { text: 'Custom integrations', included: false },
      ],
    },
    {
      name: 'Standard',
      price: '$9.99',
      period: '/month',
      ribbon: 'Popular',
      popular: true,
      features: [
        { text: 'Premium design', included: true },
        { text: 'Mobile responsive', included: true },
        { text: 'Faster delivery', included: true },
        { text: 'Basic animations', included: true },
        { text: 'Advanced integrations', included: false },
      ],
    },
    {
      name: 'Premium',
      price: '$14.99',
      period: '/month',
      ribbon: 'Best Value',
      popular: false,
      features: [
        { text: 'Custom UI/UX design', included: true },
        { text: 'Advanced animations', included: true },
        { text: 'Priority support', included: true },
        { text: 'Full responsive optimization', included: true },
        { text: 'Custom integrations', included: true },
      ],
    },
  ],
  yearly: [
    {
      name: 'Basic',
      price: '$3.99',
      period: '/month',
      ribbon: null,
      popular: false,
      features: [
        { text: 'Basic website setup', included: true },
        { text: 'Mobile responsive', included: true },
        { text: 'Email support', included: true },
        { text: 'Advanced animations', included: false },
        { text: 'Custom integrations', included: false },
      ],
    },
    {
      name: 'Standard',
      price: '$7.99',
      period: '/month',
      ribbon: 'Popular',
      popular: true,
      features: [
        { text: 'Premium design', included: true },
        { text: 'Mobile responsive', included: true },
        { text: 'Faster delivery', included: true },
        { text: 'Basic animations', included: true },
        { text: 'Advanced integrations', included: false },
      ],
    },
    {
      name: 'Premium',
      price: '$11.99',
      period: '/month',
      ribbon: 'Best Value',
      popular: false,
      features: [
        { text: 'Custom UI/UX design', included: true },
        { text: 'Advanced animations', included: true },
        { text: 'Priority support', included: true },
        { text: 'Full responsive optimization', included: true },
        { text: 'Custom integrations', included: true },
      ],
    },
  ],
};

const PricingCard = ({ plan, index, billingCycle }) => {
  return (
    <motion.div
      key={`${plan.name}-${billingCycle}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`relative flex flex-col rounded-[20px] overflow-visible
        ${plan.popular
          ? 'scale-105 z-10'
          : 'scale-100 z-0'
        }`}
      style={{
        background: plan.popular
          ? 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)'
          : 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: plan.popular
          ? '1.5px solid rgba(200,100,255,0.5)'
          : '1px solid rgba(255,255,255,0.12)',
        boxShadow: plan.popular
          ? '0 8px 60px rgba(168,85,247,0.25), 0 0 0 1px rgba(200,100,255,0.15)'
          : '0 4px 30px rgba(0,0,0,0.2)',
      }}
    >
      {/* Ribbon */}
      {plan.ribbon && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 px-5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest font-body"
          style={{
            background: plan.popular
              ? 'linear-gradient(90deg, #a855f7, #ec4899)'
              : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
            color: '#fff',
            boxShadow: '0 4px 15px rgba(168,85,247,0.4)',
          }}
        >
          {plan.ribbon}
        </div>
      )}

      <div className="p-8 flex flex-col h-full">
        {/* Plan name */}
        <h3 className="font-heading italic text-white text-2xl mb-1">{plan.name}</h3>
        
        {/* Price */}
        <div className="flex items-baseline gap-1 mt-4 mb-6">
          <AnimatePresence mode="wait">
            <motion.span
              key={plan.price}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="font-heading italic font-bold text-white"
              style={{ fontSize: '2.8rem', lineHeight: 1 }}
            >
              {plan.price}
            </motion.span>
          </AnimatePresence>
          <span className="text-white/50 font-body text-sm">{plan.period}</span>
        </div>

        {/* Divider */}
        <div
          className="w-full h-[1px] mb-6"
          style={{
            background: plan.popular
              ? 'linear-gradient(90deg, transparent, rgba(200,100,255,0.5), transparent)'
              : 'rgba(255,255,255,0.08)',
          }}
        />

        {/* Features */}
        <ul className="flex flex-col gap-3 flex-1 mb-8">
          {plan.features.map((feat, i) => (
            <li key={i} className="flex items-center gap-3 font-body text-sm">
              {feat.included ? (
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)' }}
                >
                  <Check className="w-3 h-3 text-green-400" />
                </span>
              ) : (
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}
                >
                  <X className="w-3 h-3 text-red-400" />
                </span>
              )}
              <span className={feat.included ? 'text-white/85' : 'text-white/35 line-through'}>
                {feat.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button
          className="group relative w-full py-4 rounded-full font-body font-bold text-sm uppercase tracking-widest text-white overflow-hidden transition-all duration-300"
          style={{
            background: plan.popular
              ? 'linear-gradient(90deg, #a855f7, #ec4899)'
              : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
            boxShadow: plan.popular
              ? '0 4px 20px rgba(168,85,247,0.4)'
              : '0 4px 15px rgba(99,102,241,0.3)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = plan.popular
              ? '0 8px 35px rgba(168,85,247,0.6)'
              : '0 8px 30px rgba(99,102,241,0.5)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = plan.popular
              ? '0 4px 20px rgba(168,85,247,0.4)'
              : '0 4px 15px rgba(99,102,241,0.3)';
          }}
        >
          {/* Shimmer overlay */}
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
          <span className="relative z-10">Buy Now</span>
        </button>
      </div>
    </motion.div>
  );
};

const PricingSection = () => {
  const [billing, setBilling] = useState('monthly');

  return (
    <section
      id="pricing"
      className="relative py-32 px-4 md:px-8 lg:px-16 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 70%, #1a1a2e 100%)',
      }}
    >
      {/* Abstract blobs */}
      <div
        className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute bottom-[-80px] right-[-80px] w-[450px] h-[450px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)', filter: 'blur(80px)' }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-body uppercase tracking-[0.3em] mb-4" style={{ color: 'rgba(200,100,255,0.8)' }}>
            // Pricing
          </p>
          <h2 className="font-heading italic text-white text-5xl md:text-6xl lg:text-7xl tracking-tight mb-5">
            Our <span className="gold-text">Pricing &amp; Plans</span>
          </h2>
          <p className="text-white/50 font-body text-lg max-w-xl mx-auto leading-relaxed">
            Choose the perfect plan based on your business needs. Simple, transparent, and scalable.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-center justify-center mb-16"
        >
          <div
            className="relative flex items-center p-1 rounded-full font-body text-sm font-semibold"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {['monthly', 'yearly'].map((cycle) => (
              <button
                key={cycle}
                onClick={() => setBilling(cycle)}
                className="relative z-10 px-7 py-2.5 rounded-full capitalize transition-colors duration-300"
                style={{ color: billing === cycle ? '#fff' : 'rgba(255,255,255,0.4)' }}
              >
                {billing === cycle && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #a855f7, #ec4899)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cycle}</span>
                {cycle === 'yearly' && (
                  <span
                    className="ml-2 text-[10px] px-2 py-0.5 rounded-full relative z-10"
                    style={{ background: 'rgba(34,197,94,0.2)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.3)' }}
                  >
                    Save 20%
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {plans[billing].map((plan, i) => (
            <PricingCard key={`${plan.name}-${billing}`} plan={plan} index={i} billingCycle={billing} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-white/30 font-body text-sm mt-16"
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
};

export default PricingSection;
