import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const RecentBlog = () => {
  const posts = [
    {
      title: "2025 Web Design Trends",
      category: "Design",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop"
    },
    {
      title: "Core Web Vitals Optimization",
      category: "Development",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Brand Strategy That Converts",
      category: "Strategy",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="blog" className="py-24 bg-primary relative z-10 px-4 md:px-8 lg:px-16 border-t border-white/5">
      <div className="mb-16 flex flex-col items-center text-center">
        <p className="text-sm font-body text-white/80 mb-4 uppercase tracking-wider">// Insights</p>
        <h2 className="font-heading italic text-white text-5xl md:text-6xl tracking-[-2px] mb-8">
          Latest Thinking
        </h2>
        <button className="text-white flex items-center gap-2 text-sm font-medium hover:text-white/80 transition-colors">
          View All Posts <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-[1rem] aspect-[4/3] mb-6 bg-zinc-900">
              <img 
                src={post.image} 
                alt={post.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="liquid-glass rounded-full px-3 py-1 text-xs text-white/90 font-body">
                {post.category}
              </span>
              <span className="text-xs text-white/50 font-body">{post.readTime}</span>
            </div>
            <h3 className="font-heading italic text-white text-2xl group-hover:text-white/80 transition-colors">
              {post.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default RecentBlog;
