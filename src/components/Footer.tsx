'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react';
import Magnetic from './Magnetic';

const socialLinks = [
  { icon: Instagram, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Youtube, href: '#' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-20 px-6 border-t border-white/5 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center md:text-left"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4">
              Let's create <span className="text-accent italic">impact.</span>
            </h2>
            <p className="text-white/20 text-sm tracking-widest uppercase font-bold">Based in Addis Ababa • Available Worldwide</p>
          </motion.div>

          <Magnetic>
            <button
              onClick={scrollToTop}
              className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-primary hover:border-accent transition-all duration-500 group"
            >
              <ArrowUp size={32} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </Magnetic>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
          <div className="flex gap-8">
            {socialLinks.map((social, i) => (
              <Magnetic key={i}>
                <a
                  href={social.href}
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-accent hover:bg-white/10 transition-all duration-500"
                >
                  <social.icon size={20} />
                </a>
              </Magnetic>
            ))}
          </div>

          <div className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em] text-center md:text-right">
            © {new Date().getFullYear()} YELSHADAY STUDIO • ALL RIGHTS RESERVED
          </div>
        </div>
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}
