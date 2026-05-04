import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const FeaturedWork = () => {
  const projects = [
    {
      title: "Lumina Fashion",
      category: "E-commerce",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop",
      colSpan: "md:col-span-2",
      rowSpan: "md:row-span-2"
    },
    {
      title: "Flow State SaaS",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1"
    },
    {
      title: "Aura Architecture",
      category: "Web Design",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
      colSpan: "md:col-span-1",
      rowSpan: "md:row-span-1"
    }
  ];

  return (
    <section id="work" className="py-24 bg-primary relative z-10 px-4 md:px-8 lg:px-16">
      <div className="mb-16 flex flex-col items-center text-center">
        <p className="text-sm font-body text-white/80 mb-4 uppercase tracking-wider">// Selected Work</p>
        <h2 className="font-heading italic text-white text-5xl md:text-6xl tracking-[-2px] mb-8">
          Case Studies
        </h2>
        <button className="text-white flex items-center gap-2 text-sm font-medium hover:text-white/80 transition-colors">
          View All Work <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`group relative overflow-hidden rounded-[1.5rem] bg-zinc-900 cursor-pointer min-h-[300px] md:min-h-[400px] ${project.colSpan} ${project.rowSpan}`}
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute bottom-0 left-0 p-8 w-full translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex justify-between items-end">
              <div>
                <span className="liquid-glass rounded-full px-3 py-1 text-xs text-white/90 font-body mb-3 inline-block">
                  {project.category}
                </span>
                <h3 className="font-heading italic text-white text-3xl">{project.title}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-transform duration-500 delay-100">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;
