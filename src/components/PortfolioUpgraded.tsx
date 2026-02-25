'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';
import Magnetic from './Magnetic';
import { Play, ExternalLink, ArrowRight } from 'lucide-react';

const categories = ['All', 'Video Editing', 'Motion Graphics', 'Branding', 'Social Media'];

const projects = [
  {
    id: 1,
    title: 'Neon Pulse',
    category: 'Motion Graphics',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
    video: 'https://vimeo.com/channels/staffpicks/3321453', // Placeholder
    description: 'A high-energy cyberpunk motion sequence showcasing brand identity.',
  },
  {
    id: 2,
    title: 'Ethereal Flow',
    category: 'Video Editing',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
    description: 'A cinematic edit focusing on nature and minimalist aesthetics.',
  },
  {
    id: 3,
    title: 'Shadow Speak',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80',
    description: 'Complete visual identity design for an underground music label.',
  },
  {
    id: 4,
    title: 'Future Frame',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    description: 'Dynamic social media campaign using advanced transitions.',
  },
];

export default function PortfolioUpgraded() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <Section
      id="portfolio"
      title="Creative Showcase"
      subtitle="Selected work across various disciplines of visual storytelling."
    >
      <div className="flex flex-wrap justify-center gap-4 mb-20">
        {categories.map((cat) => (
          <Magnetic key={cat}>
            <button
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full border text-xs uppercase tracking-widest font-bold transition-all duration-500 ${
                activeCategory === cat 
                  ? 'bg-accent border-accent text-primary shadow-[0_0_20px_rgba(197,160,89,0.3)]' 
                  : 'bg-transparent border-white/10 text-white/40 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          </Magnetic>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative cursor-pointer"
          >
            <div className="relative aspect-video overflow-hidden rounded-3xl bg-white/5 border border-white/5">
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Cinematic Overlay */}
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10 backdrop-blur-sm">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-accent text-xs font-bold uppercase tracking-widest mb-2"
                >
                  {project.category}
                </motion.span>
                <h3 className="text-3xl font-bold text-white mb-4 tracking-tighter">{project.title}</h3>
                <p className="text-white/60 mb-8 max-w-sm font-light leading-relaxed">{project.description}</p>
                
                <div className="flex gap-4">
                  <Magnetic>
                    <button className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center hover:scale-110 transition-transform">
                      <Play size={20} fill="currentColor" />
                    </button>
                  </Magnetic>
                  <Magnetic>
                    <button className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all">
                      <ExternalLink size={20} />
                    </button>
                  </Magnetic>
                </div>
              </div>

              {/* Minimalist Floating Tag */}
              <div className="absolute top-6 left-6 px-4 py-1.5 bg-primary/40 backdrop-blur-xl border border-white/10 rounded-full">
                 <span className="text-[10px] text-white/80 font-bold uppercase tracking-[0.2em]">{project.category}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center text-center">
              <h4 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-500">{project.title}</h4>
              <p className="text-white/40 text-sm font-medium">Visual Identity • {project.category}</p>
              <motion.div
                whileHover={{ x: 5 }}
                className="mt-4 text-white/20 group-hover:text-accent transition-colors"
              >
                <ArrowRight size={24} />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 text-center">
        <Magnetic>
          <button className="px-12 py-6 border border-white/10 rounded-full text-white/60 font-bold tracking-widest uppercase hover:bg-white/5 hover:text-white transition-all flex items-center gap-4 mx-auto group">
            Check all archives
            <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ArrowRight size={20} className="group-hover:text-accent" />
            </motion.div>
          </button>
        </Magnetic>
      </div>
    </Section>
  );
}
