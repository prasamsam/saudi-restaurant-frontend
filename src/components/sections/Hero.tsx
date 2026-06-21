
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
          className="w-full h-full object-cover scale-105"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-dish-in-a-professional-kitchen-40533-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/65 luxury-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block font-accent text-[10px] lg:text-xs tracking-[0.8em] text-primary uppercase mb-10 opacity-80">
            A Journey of Senses in Saudi Arabia
          </span>
          <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl mb-12 leading-[0.9] font-light">
            The Art of <br />
            <span className="gold-text italic font-medium">Fine Dining</span>
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16">
            <Button className="bg-primary text-background hover:bg-white hover:text-background px-12 py-8 text-[11px] font-accent tracking-[0.4em] font-medium uppercase transition-all duration-700 min-w-[240px] rounded-none">
              Reserve Table
            </Button>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-background px-12 py-8 text-[11px] font-accent tracking-[0.4em] font-medium uppercase transition-all duration-700 min-w-[240px] rounded-none">
              View Menu
            </Button>
          </div>
        </motion.div>

        {/* Floating Stats */}
        <div className="hidden lg:grid grid-cols-4 gap-12 absolute -bottom-36 left-1/2 -translate-x-1/2 w-full max-w-5xl bg-card/40 backdrop-blur-2xl border border-white/5 p-12 shadow-2xl">
          <div className="text-center">
            <p className="font-headline text-4xl gold-text mb-2">12+</p>
            <p className="font-accent text-[9px] tracking-[0.3em] uppercase text-white/50">Years of Excellence</p>
          </div>
          <div className="text-center border-l border-white/5">
            <p className="font-headline text-4xl gold-text mb-2">450</p>
            <p className="font-accent text-[9px] tracking-[0.3em] uppercase text-white/50">Daily Guests</p>
          </div>
          <div className="text-center border-l border-white/5">
            <p className="font-headline text-4xl gold-text mb-2">85</p>
            <p className="font-accent text-[9px] tracking-[0.3em] uppercase text-white/50">Signature Dishes</p>
          </div>
          <div className="text-center border-l border-white/5">
            <p className="font-headline text-4xl gold-text mb-2">24</p>
            <p className="font-accent text-[9px] tracking-[0.3em] uppercase text-white/50">Awards Won</p>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20"
      >
        <ChevronDown className="w-8 h-8 font-light" />
      </motion.div>
    </section>
  );
};
