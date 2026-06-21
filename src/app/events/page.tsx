
"use client";

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-body text-xs tracking-[0.6em] text-primary uppercase mb-4 block">Exclusive</span>
            <h1 className="font-headline text-5xl lg:text-7xl mb-6">Private Events</h1>
            <p className="text-white/60 font-body max-w-2xl mx-auto leading-relaxed">
              From corporate galas to intimate celebrations, Majesty Bistro offers bespoke event curation in our legendary private lounges.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div className="relative aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" 
                alt="Corporate Event"
                className="w-full h-full object-cover bronze-border"
              />
              <div className="absolute bottom-0 left-0 p-8 bg-background/80 backdrop-blur-md border-r border-t border-white/5">
                <h3 className="font-headline text-2xl mb-2">Corporate Soirees</h3>
                <p className="text-xs text-white/60 uppercase tracking-widest">Seating up to 50 guests</p>
              </div>
            </div>
            <div className="relative aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200" 
                alt="Wedding Event"
                className="w-full h-full object-cover bronze-border"
              />
              <div className="absolute bottom-0 left-0 p-8 bg-background/80 backdrop-blur-md border-r border-t border-white/5">
                <h3 className="font-headline text-2xl mb-2">Bespoke Weddings</h3>
                <p className="text-xs text-white/60 uppercase tracking-widest">Intimate ceremony spaces</p>
              </div>
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center bronze-border p-16">
            <h2 className="font-headline text-3xl mb-8">Begin Your Celebration</h2>
            <p className="text-white/60 font-body mb-10 leading-loose">
              Our dedicated events team is ready to assist you in planning an unforgettable experience. Contact us to receive our bespoke event brochure.
            </p>
            <Button className="bg-primary text-background px-12 py-8 text-xs tracking-widest uppercase font-bold hover:bg-white transition-all">
              Inquire Now
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
