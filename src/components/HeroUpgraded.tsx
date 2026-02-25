'use client';

import React from 'react';
import { motion } from 'framer-motion';
import AnimatedHeadline from './AnimatedHeadline';
import Magnetic from './Magnetic';
import { ChevronDown } from 'lucide-react';

import Scene from './Scene';

export default function HeroUpgraded() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-primary px-6">
      {/* Cinematic Noise Texture */}
      <div className="noise-bg" />

      {/* 3D Background Scene */}
      <Scene />

      <div className="relative z-20 max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 p-1 bg-white/5 border border-white/10 rounded-full flex items-center gap-4 px-6 py-2 backdrop-blur-3xl animate-pulse-slow"
        >
          <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_#C5A059]" />
          <span className="text-white/60 text-xs uppercase tracking-widest font-medium">Available for new creative ventures</span>
        </motion.div>

        <h1 className="text-6xl md:text-9xl font-bold text-white mb-8 leading-none tracking-tighter text-center">
          <AnimatedHeadline text="CRAFTING VISUAL" />
          <span className="text-gradient block mt-2">
            <AnimatedHeadline text="STORIES THAT MOVE" />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/40 text-lg md:text-2xl max-w-3xl mx-auto mb-12 font-light text-center leading-relaxed"
        >
          Premium Motion & Branding Studio for Digital Visionaries. 
          Bridging the gap between cinema and code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <Magnetic>
            <button className="group relative px-10 py-5 bg-accent text-primary rounded-full font-bold text-lg overflow-hidden transition-transform hover:scale-105">
              <span className="relative z-10">EXPLORE WORK</span>
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </button>
          </Magnetic>

          <Magnetic>
            <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-xl group flex items-center gap-3">
              WATCH SHOWREEL
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
              </div>
            </button>
          </Magnetic>
        </motion.div>
      </div>

      {/* Luxury Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-white/20 to-accent animate-bounce-slow" />
      </motion.div>
    </section>
  );
}
