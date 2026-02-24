'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import Section from './Section';

export default function Contact() {
  return (
    <Section id="contact" title="Start a Conversation" subtitle="Contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8">Let's build something extraordinary together.</h3>
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-accent">
                <Mail size={24} />
              </div>
              <div>
                <span className="text-white/40 block text-sm uppercase tracking-widest mb-1">Email Me</span>
                <span className="text-white text-lg font-medium">hello@creativefolio.com</span>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-accent">
                <MapPin size={24} />
              </div>
              <div>
                <span className="text-white/40 block text-sm uppercase tracking-widest mb-1">Location</span>
                <span className="text-white text-lg font-medium">Addis Ababa, Ethiopia</span>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-accent">
                <Phone size={24} />
              </div>
              <div>
                <span className="text-white/40 block text-sm uppercase tracking-widest mb-1">Call Me</span>
                <span className="text-white text-lg font-medium">+251 912 345 678</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="space-y-6 glass-morphism p-8 md:p-12 rounded-[2rem]"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-white/60 text-sm ml-2">Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent focus:outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-white/60 text-sm ml-2">Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent focus:outline-none transition-colors"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-white/60 text-sm ml-2">Subject</label>
            <input
              type="text"
              placeholder="Project Inquiry"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent focus:outline-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-white/60 text-sm ml-2">Message</label>
            <textarea
              rows={4}
              placeholder="Tell me about your project..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent focus:outline-none transition-colors resize-none"
            />
          </div>
          <button className="w-full bg-accent text-primary p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
            Send Message <Send size={20} />
          </button>
        </motion.form>
      </div>
    </Section>
  );
}
