"use client";

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <span className="font-body text-xs tracking-[0.6em] text-primary uppercase mb-6 block">Our Legacy</span>
              <h1 className="font-headline text-5xl lg:text-7xl mb-10 leading-tight">The Majesty <br />Philosophy</h1>
              <p className="text-muted-foreground font-body leading-loose mb-8">
                Founded in the heart of Riyadh, Majesty Bistro was born from a singular vision: to create a sanctuary where the rich heritage of Saudi Arabia meets the pinnacle of modern luxury hospitality.
              </p>
              <p className="text-muted-foreground font-body leading-loose mb-10">
                We believe that dining is more than just sustenance; it is a cultural dialogue, a sensory journey, and a moment of connection. Our chefs source only the finest regional ingredients, respecting tradition while pushing the boundaries of what is possible in the kitchen.
              </p>
              <div className="grid grid-cols-2 gap-8 py-8 border-y border-border">
                <div>
                  <h4 className="font-headline text-2xl gold-text mb-2">Excellence</h4>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">In every meticulous detail</p>
                </div>
                <div>
                  <h4 className="font-headline text-2xl gold-text mb-2">Heritage</h4>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">Roots in Arabian history</p>
                </div>
              </div>
            </motion.div>
            <div className="relative aspect-[4/5]">
              <div className="absolute inset-0 bronze-border translate-x-6 translate-y-6" />
              <img 
                src="https://images.unsplash.com/photo-1550966841-3ee7adac16ef?auto=format&fit=crop&q=80&w=1200" 
                alt="Philosophy"
                className="w-full h-full object-cover relative z-10"
              />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}