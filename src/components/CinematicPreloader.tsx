'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CinematicPreloader() {
  const [loading, setLoading] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center"
        >
          <div className="relative w-full max-w-xs flex flex-col items-center">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="h-[1px] bg-accent mb-8 shadow-[0_0_15px_rgba(197,160,89,0.5)]"
            />
            
            <div className="flex justify-between w-full text-[10px] tracking-[0.3em] font-bold text-white/40 uppercase mb-2">
              <span>Initializing</span>
              <span>{percent}%</span>
            </div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl font-bold text-white tracking-widest text-center"
              >
                YELSHADAY <span className="text-accent">STUDIO</span>
              </motion.h2>
            </div>
          </div>

          <div className="absolute bottom-12 flex flex-col items-center gap-2">
            <span className="text-[10px] text-white/20 tracking-widest uppercase font-medium">Digital Craftsmanship</span>
            <div className="w-[1px] h-10 bg-gradient-to-b from-white/20 to-transparent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
