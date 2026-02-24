'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';
import Section from './Section';

const projects = [
  {
    title: 'Cinematic Fashion Film',
    category: 'Video Editing',
    image: 'https://images.unsplash.com/photo-1492691523567-6170c3295db6?q=80&w=2070&auto=format&fit=crop',
    description: 'A fast-paced, high-energy fashion showcase with dynamic transitions.',
  },
  {
    title: 'Brand Identity Design',
    category: 'Graphic Design',
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bde2?q=80&w=2070&auto=format&fit=crop',
    description: 'Modern minimalist branding for a tech startup.',
  },
  {
    title: 'Music Video Production',
    category: 'Video Editing',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop',
    description: 'Cinematic story-driven music video with color grading.',
  },
  {
    title: 'Motion Graphics Reel',
    category: 'Graphic Design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2070&auto=format&fit=crop',
    description: 'Abstract 3D motion graphics for a global event.',
  },
];

export default function Portfolio() {
  return (
    <Section id="portfolio" title="Featured Work" subtitle="Portfolio">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative h-96 rounded-3xl overflow-hidden bg-white/5 border border-white/10"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

            {/* Content */}
            <div className="absolute inset-0 p-10 flex flex-col justify-end transform transition-transform duration-500 group-hover:translate-y-0 translate-y-4">
              <span className="text-accent text-sm font-bold uppercase tracking-widest mb-2">
                {project.category}
              </span>
              <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-white/60 mb-6 opacity-0 group-hover:opacity-100 transition-opacity">
                {project.description}
              </p>
              
              <div className="flex gap-4">
                <button className="p-3 bg-accent text-primary rounded-full hover:scale-110 transition-transform">
                  <Play size={20} fill="currentColor" />
                </button>
                <button className="p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors">
                  <ExternalLink size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
