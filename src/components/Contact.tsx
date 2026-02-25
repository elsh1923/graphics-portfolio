'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import Section from './Section';
import Magnetic from './Magnetic';

export default function Contact() {
  return (
    <Section id="contact" title="Let's Talk" subtitle="REACH OUT">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
        {/* Contact Info */}
        <div className="flex flex-col justify-center">
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-10 tracking-tighter leading-tight text-center lg:text-left">
            Have a project in mind? <span className="text-accent">Let's create something</span> that moves people.
          </h3>
          <div className="space-y-10">
            {[
              { icon: Mail, label: 'Email Me', val: 'hello@yelshaday.studio' },
              { icon: MapPin, label: 'Global Availability', val: 'Addis Ababa, ETH' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-8 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                  <item.icon size={24} />
                </div>
                <div>
                  <span className="text-white/20 block text-[10px] font-bold uppercase tracking-widest mb-1">{item.label}</span>
                  <span className="text-white text-xl font-medium tracking-tight">{item.val}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8 p-1 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-3xl overflow-hidden"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="bg-primary/40 p-10 md:p-14 rounded-[2.8rem] space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-white/20 text-[10px] uppercase font-bold tracking-widest ml-4">Your Name</label>
                <input
                  type="text"
                  placeholder="E.g. Alexander Rossi"
                  className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-white focus:border-accent focus:outline-none transition-all duration-500 placeholder:text-white/10"
                />
              </div>
              <div className="space-y-3">
                <label className="text-white/20 text-[10px] uppercase font-bold tracking-widest ml-4">Your Email</label>
                <input
                  type="email"
                  placeholder="E.g. alexander@rossi.com"
                  className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-white focus:border-accent focus:outline-none transition-all duration-500 placeholder:text-white/10"
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-white/20 text-[10px] uppercase font-bold tracking-widest ml-4">How can I help?</label>
              <textarea
                rows={4}
                placeholder="Briefly describe your project goals..."
                className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-white focus:border-accent focus:outline-none transition-all duration-500 resize-none placeholder:text-white/10"
              />
            </div>

            <Magnetic>
              <button className="w-full group bg-accent text-primary p-6 rounded-3xl font-bold tracking-widest uppercase flex items-center justify-center gap-4 transition-all duration-500 hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]">
                Send Inquiry
                <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                   <ArrowRight size={18} />
                </div>
              </button>
            </Magnetic>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
