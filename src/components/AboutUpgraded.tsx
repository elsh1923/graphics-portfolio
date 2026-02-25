'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import Magnetic from './Magnetic';

export default function AboutUpgraded() {
  return (
    <Section id="about" title="Philosophy" subtitle="Bridging the gap between conceptual branding and cinematic motion.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/5"
        >
          <img
            src="https://images.unsplash.com/photo-1552581234-26160f608093?w=800&q=80"
            alt="Designer"
            className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />
          
          <div className="absolute bottom-12 left-12 right-12">
            <div className="p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl">
              <span className="text-accent text-[10px] font-bold uppercase tracking-widest block mb-2">Expertise In</span>
              <p className="text-white text-lg font-bold leading-tight">Motion Direction, High-End Visual Identity, & Narrative Post-Production.</p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col space-y-12">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:text-left"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter">
              Crafting Digital Stories with <span className="text-accent">Precision.</span>
            </h3>
            <p className="text-white/40 text-lg md:text-xl font-light leading-relaxed">
              With over half a decade in the creative industry, I've dedicated my craft to the intersection of motion and design. My approach is rooted in cinematic principles—lighting, pacing, and emotional impact—applied to the digital landscape.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-8">
            {[
              { label: 'Studio Projects', val: '150+' },
              { label: 'Creative Years', val: '06' },
              { label: 'Award Features', val: '12' },
              { label: 'Happy Clients', val: '80+' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="p-6 bg-white/5 border border-white/5 rounded-3xl hover:border-accent/20 transition-colors group"
              >
                <span className="block text-3xl font-bold text-white mb-1 group-hover:text-accent transition-colors">{stat.val}</span>
                <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          <Magnetic>
             <button className="w-fit flex items-center gap-4 text-white font-bold uppercase tracking-widest text-xs group mx-auto lg:mx-0">
                <span className="px-6 py-4 bg-white/5 border border-white/10 rounded-full group-hover:bg-accent group-hover:text-primary transition-all">Read Full Story</span>
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 group-hover:border-accent transition-all">
                   <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
             </button>
          </Magnetic>
        </div>
      </div>
    </Section>
  );
}

import { ArrowRight } from 'lucide-react';
