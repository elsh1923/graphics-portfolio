'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="Crafting Visual Stories" subtitle="About Me">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-accent/20 rounded-3xl blur-2xl group-hover:bg-accent/40 transition-colors duration-500" />
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=1998&auto=format&fit=crop"
              alt="Creative Professional"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Hi, I'm a <span className="text-accent underline decoration-accent/30 underline-offset-8">Creative Storyteller</span> based in the digital world.
          </h3>
          <p className="text-white/60 text-lg mb-6 leading-relaxed">
            With over 5 years of experience in the creative industry, I've mastered the art of combining technical skill with artistic vision. Whether I'm editing a cinematic film or designing a brand's identity, my focus is always on creating emotional connections and memorable experiences.
          </p>
          <p className="text-white/60 text-lg mb-8 leading-relaxed">
            I believe that great design and editing are invisible—they feel "right" without you knowing why. My goal is to bridge the gap between imagination and reality.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <span className="text-white font-bold block mb-1">Born in</span>
              <span className="text-white/40">1998, Addis Ababa</span>
            </div>
            <div>
              <span className="text-white font-bold block mb-1">Experience</span>
              <span className="text-white/40">5+ Years Freelancing</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
