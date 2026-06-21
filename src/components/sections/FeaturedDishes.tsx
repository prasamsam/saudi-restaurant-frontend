"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const dishes = [
  {
    name: "Golden Lamb Shank",
    price: "SAR 340",
    desc: "Slow-cooked for 12 hours with authentic Saudi spices and saffron infusion.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Saffron Sea Bass",
    price: "SAR 280",
    desc: "Wild-caught sea bass pan-seared and served with lemon-truffle reduction.",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Desert Oasis Truffle",
    price: "SAR 120",
    desc: "A decadent chocolate creation inspired by the rich textures of the desert.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800",
  }
];

export const FeaturedDishes = () => {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="font-body text-xs tracking-[0.6em] text-primary uppercase mb-4 block">The Chef's Selection</span>
            <h2 className="font-headline text-4xl lg:text-6xl">Culinary Masterpieces</h2>
          </div>
          <Button variant="link" className="text-primary tracking-widest uppercase text-xs p-0 h-auto hover:text-foreground transition-colors">
            Explore Full Menu →
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {dishes.map((dish, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden mb-8">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-headline text-2xl tracking-tight">{dish.name}</h3>
                <span className="font-headline text-primary font-bold">{dish.price}</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed font-body">
                {dish.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};