
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-110"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-dish-in-a-professional-kitchen-40533-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 luxury-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="inline-block font-body text-xs lg:text-sm tracking-[0.6em] text-primary uppercase mb-6">
            A Journey of Senses in Saudi Arabia
          </span>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight">
            The Art of <br />
            <span className="gold-text italic">Fine Dining</span>
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <Button className="bg-primary text-background hover:bg-secondary hover:text-white px-10 py-7 text-xs tracking-[0.3em] font-bold uppercase transition-all duration-500 min-w-[220px]">
              Reserve Table
            </Button>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-background px-10 py-7 text-xs tracking-[0.3em] font-bold uppercase transition-all duration-500 min-w-[220px]">
              View Menu
            </Button>
          </div>
        </motion.div>

        {/* Floating Stats */}
        <div className="hidden lg:grid grid-cols-4 gap-12 absolute -bottom-32 left-1/2 -translate-x-1/2 w-full max-w-5xl bg-card/40 backdrop-blur-xl border border-white/5 p-10 rounded-xl">
          <div className="text-center">
            <p className="font-headline text-3xl gold-text mb-1">12+</p>
            <p className="text-[10px] tracking-widest uppercase text-white/60">Years of Excellence</p>
          </div>
          <div className="text-center border-l border-white/10">
            <p className="font-headline text-3xl gold-text mb-1">450</p>
            <p className="text-[10px] tracking-widest uppercase text-white/60">Daily Guests</p>
          </div>
          <div className="text-center border-l border-white/10">
            <p className="font-headline text-3xl gold-text mb-1">85</p>
            <p className="text-[10px] tracking-widest uppercase text-white/60">Signature Dishes</p>
          </div>
          <div className="text-center border-l border-white/10">
            <p className="font-headline text-3xl gold-text mb-1">24</p>
            <p className="text-[10px] tracking-widest uppercase text-white/60">Awards Won</p>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
};
