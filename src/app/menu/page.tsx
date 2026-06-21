
"use client";

import React from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { FeaturedDishes } from '@/components/sections/FeaturedDishes';
import { motion } from 'framer-motion';

export default function MenuPage() {
  return (
    <PublicLayout>
      <main>
        <section className="pt-40 pb-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-body text-xs tracking-[0.6em] text-primary uppercase mb-4 block">Gastronomy</span>
              <h1 className="font-headline text-5xl lg:text-7xl mb-12">The Culinary Collection</h1>
              <p className="text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed text-sm lg:text-base">
                A meticulously curated menu where traditional Saudi ingredients meet avant-garde global techniques. Every dish is a masterpiece of flavor and presentation.
              </p>
            </motion.div>
          </div>
        </section>

        <FeaturedDishes />

        <section className="py-20 px-6 lg:px-12 bg-accent/30">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="font-headline text-3xl mb-12">Private Dining Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
              <div className="bronze-border p-10 bg-card">
                <h3 className="font-headline text-xl text-primary mb-4">Royal Tasting Menu</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">A 12-course journey through the history of Arabian spices, served in our most exclusive private lounge.</p>
                <span className="font-headline text-lg">SAR 1,200 / Guest</span>
              </div>
              <div className="bronze-border p-10 bg-card">
                <h3 className="font-headline text-xl text-primary mb-4">Seaside Elegance</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">The freshest catch from the Red Sea, prepared with saffron-infused reductions and truffle garnishes.</p>
                <span className="font-headline text-lg">SAR 850 / Guest</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PublicLayout>
  );
}
