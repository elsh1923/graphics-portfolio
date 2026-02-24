'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center md:text-left"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Let's Create <span className="text-accent">Visual Magic.</span>
            </h2>
            <p className="text-white/40 text-lg">Open for freelance and collaborations.</p>
          </motion.div>

          <button
            onClick={scrollToTop}
            className="p-6 bg-white/5 border border-white/10 rounded-full text-white hover:bg-accent hover:text-primary transition-all group"
          >
            <ArrowUp className="w-8 h-8 group-hover:scale-110 transition-transform" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/10">
          <div className="text-2xl font-bold text-accent">
            CREATIVE<span className="text-white">PORTFOLIO</span>
          </div>

          <div className="flex gap-6">
            {[Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -5, color: '#F9A826' }}
                className="text-white/60 transition-colors"
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </div>

          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Yelshaday Creative. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
