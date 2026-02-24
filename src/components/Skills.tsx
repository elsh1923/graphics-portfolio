'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

const skills = [
  { name: 'Adobe Premiere Pro', level: 95 },
  { name: 'After Effects', level: 90 },
  { name: 'Adobe Photoshop', level: 92 },
  { name: 'Illustrator', level: 85 },
  { name: 'Figma', level: 88 },
  { name: 'Motion Graphics', level: 90 },
];

export default function Skills() {
  return (
    <Section id="skills" title="Technical Arsenal" subtitle="Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Mastering the Tools of the Trade</h3>
          <p className="text-white/60 mb-8 leading-relaxed">
            I specialize in high-end video editing and graphic design, bringing stories to life through precise cuts and stunning visuals. My workflow is optimized for speed and creative excellence.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-accent transition-colors">
              <span className="text-accent text-3xl font-bold block mb-2">5+</span>
              <span className="text-white/60 uppercase tracking-widest text-xs">Years Experience</span>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-accent transition-colors">
              <span className="text-accent text-3xl font-bold block mb-2">100+</span>
              <span className="text-white/60 uppercase tracking-widest text-xs">Projects Completed</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {skills.map((skill, index) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-2">
                <span className="text-white/80 font-medium">{skill.name}</span>
                <span className="text-accent">{skill.level}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-accent to-highlight"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
