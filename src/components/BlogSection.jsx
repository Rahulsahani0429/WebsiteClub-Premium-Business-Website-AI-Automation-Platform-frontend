import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Lightbulb, Target, Code2, Users } from 'lucide-react';

const GOLD = '#C9A84C';
const GOLD_DIM = 'rgba(201,168,76,0.2)';
const GOLD_BORDER = 'rgba(201,168,76,0.3)';

const posts = [
  {
    category: 'Web Design',
    date: 'May 20, 2024',
    title: '10 Web Design Principles That Drive Engagement in 2024',
    desc: 'Discover the essential design principles that help create stunning websites that engage visitors and drive real business results.',
    image: '/blog_webdesign.png',
    accentColor: GOLD,
  },
  {
    category: 'Digital Strategy',
    date: 'May 15, 2024',
    title: 'How a Strong Digital Strategy Transforms Your Brand',
    desc: 'A clear digital strategy aligns your brand, website, and marketing to attract the right audience and convert them into loyal customers.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    accentColor: GOLD,
  },
  {
    category: 'Development',
    date: 'May 10, 2024',
    title: 'Why Performance Matters: Building Fast & Scalable Websites',
    desc: 'Learn why website speed, clean code, and scalable architecture are key to better user experience and long-term growth.',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=800&auto=format&fit=crop',
    accentColor: GOLD,
  },
  {
    category: 'Branding',
    date: 'May 05, 2024',
    title: 'Branding Through Design: Creating Meaningful Connections',
    desc: "Good design isn't just about looks — it's about building trust, telling your story, and connecting with your audience.",
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop',
    accentColor: GOLD,
  },
];

const features = [
  { Icon: Lightbulb, title: 'Insight-Driven Content', desc: 'Actionable insights from real-world experience.' },
  { Icon: Target,    title: 'Strategy That Works',    desc: 'Proven strategies to help you grow faster.' },
  { Icon: Code2,     title: 'Focused on Results',     desc: 'Everything we share is designed to deliver real impact.' },
  { Icon: Users,     title: 'Built for Business Growth', desc: 'Our content empowers brands to scale with confidence.' },
];

/* ── Blog Card ─────────────────────────────────────── */
const BlogCard = ({ post, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="group relative flex flex-col rounded-[18px] overflow-hidden cursor-pointer"
    style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(201,168,76,0.15)',
      backdropFilter: 'blur(10px)',
      transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease',
    }}
    whileHover={{
      scale: 1.04,
      y: -8,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    }}
    onMouseEnter={e => {
      e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px ${GOLD_BORDER}`;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    {/* Animated border sweep top → bottom */}
    <span
      className="pointer-events-none absolute left-0 top-0 w-[2px] h-0 group-hover:h-full z-20 transition-all duration-700"
      style={{ background: `linear-gradient(180deg, transparent, ${GOLD}, transparent)` }}
    />
    <span
      className="pointer-events-none absolute right-0 top-0 w-[2px] h-0 group-hover:h-full z-20 transition-all duration-700 delay-100"
      style={{ background: `linear-gradient(180deg, transparent, ${GOLD}, transparent)` }}
    />

    {/* Diagonal shimmer */}
    <span
      className="pointer-events-none absolute inset-0 -translate-x-full -translate-y-full group-hover:translate-x-full group-hover:translate-y-full transition-transform duration-1000 z-10"
      style={{
        background: 'linear-gradient(135deg, transparent 40%, rgba(201,168,76,0.07) 50%, transparent 60%)',
      }}
    />

    {/* Image */}
    <div className="relative overflow-hidden" style={{ height: '200px' }}>
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
        style={{ filter: 'brightness(0.75) saturate(0.85)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(10,10,15,0.1) 0%, rgba(10,10,15,0.7) 100%)' }}
      />
      {/* Category badge */}
      <span
        className="absolute top-4 left-4 font-body text-[10px] uppercase tracking-[0.25em] px-3 py-1 rounded-full"
        style={{ background: GOLD_DIM, color: GOLD, border: `1px solid ${GOLD_BORDER}`, backdropFilter: 'blur(8px)' }}
      >
        {post.category}
      </span>
    </div>

    {/* Content */}
    <div className="flex flex-col flex-1 p-6">
      {/* Category + date row */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-body text-[10px] uppercase tracking-[0.25em]" style={{ color: GOLD }}>
          {post.category}
        </span>
        <span className="font-body text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
          {post.date}
        </span>
      </div>

      {/* Thin gold rule */}
      <div className="w-8 h-[1px] mb-4 transition-all duration-500 group-hover:w-16" style={{ background: GOLD }} />

      {/* Title */}
      <h3
        className="font-heading italic text-white text-lg leading-snug mb-3 flex-1"
        style={{ letterSpacing: '-0.3px' }}
      >
        {post.title}
      </h3>

      {/* Desc */}
      <p className="font-body text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.45)' }}>
        {post.desc}
      </p>

      {/* Read more */}
      <a
        href="#"
        className="inline-flex items-center gap-2 font-body font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 group/link"
        style={{ color: GOLD }}
        onMouseEnter={e => { e.currentTarget.style.gap = '12px'; }}
        onMouseLeave={e => { e.currentTarget.style.gap = '8px'; }}
      >
        Read More
        <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
      </a>
    </div>
  </motion.div>
);

/* ── Feature Block ─────────────────────────────────── */
const FeatureBlock = ({ Icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: 0.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="flex items-start gap-4"
  >
    <div
      className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center"
      style={{ background: GOLD_DIM, border: `1px solid ${GOLD_BORDER}` }}
    >
      <Icon size={18} style={{ color: GOLD }} strokeWidth={1.5} />
    </div>
    <div>
      <h4 className="font-heading italic text-white text-base mb-1">{title}</h4>
      <p className="font-body text-sm leading-snug" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
    </div>
  </motion.div>
);

/* ── Main Section ──────────────────────────────────── */
const BlogSection = () => (
  <section
    id="blog"
    className="relative overflow-hidden py-32 px-4 md:px-10 lg:px-20"
    style={{ background: '#0A0A0F' }}
  >
    {/* Ambient glow */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
      style={{ background: `radial-gradient(ellipse, ${GOLD_DIM} 0%, transparent 70%)`, filter: 'blur(100px)' }}
    />

    {/* Noise texture */}
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.025]"
      style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/asfalt-dark.png")' }}
    />

    <div className="relative z-10 max-w-[1300px] mx-auto">

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16"
      >
        {/* Top row: left bullet list + center heading + right CTA */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-6">

          {/* Left: taglines */}
          <div className="hidden lg:flex flex-col gap-1 min-w-[160px]">
            {['Fresh ideas.', 'Proven strategies.', 'Real results.'].map((t, i) => (
              <span key={i} className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{t}</span>
            ))}
          </div>

          {/* Center: heading */}
          <div className="flex-1 text-center">
            <p
              className="font-body text-xs uppercase tracking-[0.35em] mb-3 inline-flex items-center gap-3"
              style={{ color: GOLD }}
            >
              <span className="inline-block w-6 h-[1px]" style={{ background: GOLD }} />
              Our Blog
              <span className="inline-block w-6 h-[1px]" style={{ background: GOLD }} />
            </p>
            <h2 className="font-heading text-white text-5xl md:text-6xl lg:text-7xl tracking-[-2px] leading-[1]">
              Latest{' '}
              <span className="gold-text">
                Thinking
              </span>
            </h2>
          </div>

          {/* Right: CTA */}
          <div className="min-w-[160px] flex justify-end">
            <motion.a
              href="#"
              whileHover={{ y: -2 }}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-body font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300"
              style={{
                border: `1px solid ${GOLD_BORDER}`,
                color: GOLD,
                background: GOLD_DIM,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = `rgba(201,168,76,0.25)`; e.currentTarget.style.boxShadow = `0 4px 20px ${GOLD_DIM}`; }}
              onMouseLeave={e => { e.currentTarget.style.background = GOLD_DIM; e.currentTarget.style.boxShadow = 'none'; }}
            >
              View All Articles
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.a>
          </div>
        </div>

        {/* Subheading */}
        <p
          className="text-center font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.45)' }}
        >
          Insights, strategies, and ideas to help your brand grow, stand out, and stay ahead in the digital world.
        </p>
      </motion.div>

      {/* ── Blog Cards Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
        {posts.map((post, i) => (
          <BlogCard key={i} post={post} index={i} />
        ))}
      </div>

      {/* ── Divider ── */}
      <div
        className="w-full h-[1px] mb-16"
        style={{ background: `linear-gradient(90deg, transparent, ${GOLD_BORDER}, transparent)` }}
      />

      {/* ── Feature Row ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((f, i) => (
          <FeatureBlock key={i} {...f} index={i} />
        ))}
      </div>

    </div>
  </section>
);

export default BlogSection;
