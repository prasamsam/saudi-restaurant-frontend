"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const experiences = [
  {
    title: "Fine Dining",
    desc: "An exquisite multi-course journey curated by our world-class chefs.",
    image: "https://images.unsplash.com/photo-1550966841-3ee7adac16ef?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Private Dining",
    desc: "Intimate and exclusive spaces for your most precious celebrations.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "VIP Lounge",
    desc: "The pinnacle of Saudi hospitality with personalized service.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
  }
];

export const SignatureExperiences = () => {
  return (
    <section className="py-32 px-6 lg:px-12 bg-accent/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="font-body text-xs tracking-[0.6em] text-primary uppercase mb-4 block">Our Offerings</span>
          <h2 className="font-headline text-4xl lg:text-6xl mb-6">Signature Experiences</h2>
          <div className="w-24 h-[1px] bg-primary mx-auto opacity-50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative overflow-hidden aspect-[4/5] bronze-border bg-card"
            >
              <Image
                src={exp.image}
                alt={exp.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 dark:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="font-headline text-2xl mb-2 text-foreground group-hover:text-primary transition-colors">{exp.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed max-w-[260px] transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {exp.desc}
                </p>
                <div className="mt-6 w-0 group-hover:w-full h-[1px] bg-primary transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};