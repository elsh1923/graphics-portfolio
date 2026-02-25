'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import Magnetic from './Magnetic';

const skillCategories = [
  {
    category: 'Motion Direction',
    skills: [
      { name: 'After Effects', level: 95 },
      { name: 'Premiere Pro', level: 90 },
      { name: 'Cinema 4D', level: 75 },
    ]
  },
  {
    category: 'Visual Design',
    skills: [
      { name: 'Photoshop', level: 98 },
      { name: 'Illustrator', level: 92 },
      { name: 'Figma', level: 85 },
    ]
  }
];

export default function SkillsUpgraded() {
  return (
    <Section id="skills" title="Technical Arsenal" subtitle="A curation of digital instruments used to craft immersive experiences.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        {skillCategories.map((group, idx) => (
          <div key={group.category} className="flex flex-col space-y-10">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="text-2xl font-bold text-white tracking-widest uppercase flex items-center gap-4"
            >
              <div className="w-10 h-[1px] bg-accent" />
              {group.category}
            </motion.h3>

            <div className="space-y-8">
              {group.skills.map((skill, i) => (
                <div key={skill.name} className="flex flex-col space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-white/60 text-sm font-bold uppercase tracking-widest">{skill.name}</span>
                    <span className="text-accent text-xs font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full bg-accent shadow-[0_0_10px_rgba(197,160,89,0.4)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-32 p-12 bg-white/5 border border-white/5 rounded-[3rem] backdrop-blur-3xl flex flex-col md:flex-row items-center justify-between gap-12"
      >
        <div className="max-w-xl text-center">
           <h4 className="text-2xl font-bold text-white mb-4">Interested in a high-end collaboration?</h4>
           <p className="text-white/40 font-light">Available for limited freelance commissions and creative studio partnerships globally.</p>
        </div>
        <Magnetic>
          <button className="px-10 py-5 bg-white text-primary rounded-full font-bold text-sm tracking-widest uppercase hover:bg-accent transition-all duration-500">
            Get in touch
          </button>
        </Magnetic>
      </motion.div>
    </Section>
  );
}
