
import React from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Hero } from '@/components/sections/Hero';
import { SignatureExperiences } from '@/components/sections/SignatureExperiences';
import { FeaturedDishes } from '@/components/sections/FeaturedDishes';

export default function Home() {
  return (
    <PublicLayout>
      <main>
        <Hero />
        
        {/* Editorial Split Section */}
        <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-[3/4] lg:aspect-auto h-[600px]">
              <div className="absolute top-10 -left-10 w-full h-full bronze-border z-0" />
              <img 
                src="https://images.unsplash.com/photo-1583394293214-28dea15ee548?auto=format&fit=crop&q=80&w=800" 
                alt="The Chef"
                className="w-full h-full object-cover relative z-10"
              />
              <div className="absolute -bottom-10 -right-10 bg-card p-12 max-w-xs z-20 border border-border hidden lg:block">
                <p className="font-headline text-lg italic text-foreground/80">"Cooking is a language that speaks to the soul. We translate tradition into modern luxury."</p>
                <p className="mt-4 font-body text-[10px] tracking-[0.2em] uppercase text-primary">— Chef Al-Faisal</p>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-xs tracking-[0.6em] text-primary uppercase mb-6 block">Our Legacy</span>
              <h2 className="font-headline text-4xl lg:text-6xl mb-10 leading-tight">Tradition Reimagined <br />Through Elegance</h2>
              <p className="text-muted-foreground font-body leading-loose mb-10">
                Located in the vibrant heart of Saudi Arabia, Majesty Bistro is more than just a restaurant. It is a sanctuary of culinary storytelling, where ancient Arabian spices meet contemporary global techniques.
              </p>
              <p className="text-muted-foreground font-body leading-loose mb-12">
                Our vision is to elevate the hospitality experience, creating a space where every guest feels like royalty. From our meticulously sourced ingredients to our bespoke interior design, every detail is a testament to our commitment to perfection.
              </p>
              <div>
                <button className="text-[10px] tracking-[0.4em] uppercase border-b border-primary pb-2 hover:text-primary transition-colors">
                  Our Story
                </button>
              </div>
            </div>
          </div>
        </section>

        <SignatureExperiences />
        <FeaturedDishes />

        {/* Reservation CTA */}
        <section className="relative py-40 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1550966841-3ee7adac16ef?auto=format&fit=crop&q=80&w=1920" 
              alt="Interior"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
          </div>
          <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
            <h2 className="font-headline text-4xl lg:text-7xl mb-12">An Unforgettable <br />Evening Awaits</h2>
            <p className="text-muted-foreground font-body tracking-widest text-sm uppercase mb-16">Reservations Recommended for VIP Lounges</p>
            <button className="bg-primary text-primary-foreground px-16 py-8 text-xs tracking-[0.4em] font-bold uppercase hover:bg-foreground hover:text-background transition-all duration-500">
              Secure Your Table
            </button>
          </div>
        </section>
      </main>
    </PublicLayout>
  );
}
