
"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function ReservationsPage() {
  const [date, setDate] = useState<Date | undefined>(undefined);

  // Initialize date on client to avoid hydration mismatch with new Date()
  useEffect(() => {
    setDate(new Date());
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-body text-xs tracking-[0.6em] text-primary uppercase mb-4 block">Booking</span>
            <h1 className="font-headline text-5xl lg:text-7xl mb-6">Reserve Your Table</h1>
            <p className="text-white/60 font-body max-w-xl mx-auto leading-relaxed">
              Join us for an exceptional culinary journey. Please select your preferred date and time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bronze-border p-8"
            >
              <h3 className="font-headline text-2xl mb-8 border-b border-white/10 pb-4">Select Date</h3>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border border-white/5"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <h3 className="font-headline text-2xl mb-8 border-b border-white/10 pb-4">Guest Details</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-widest text-white/40">Full Name</Label>
                  <Input className="bg-white/5 border-white/10 text-white" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-widest text-white/40">Email</Label>
                  <Input className="bg-white/5 border-white/10 text-white" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-widest text-white/40">Phone Number</Label>
                  <Input className="bg-white/5 border-white/10 text-white" placeholder="+966 5..." />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-widest text-white/40">Guests</Label>
                  <Input className="bg-white/5 border-white/10 text-white" type="number" defaultValue={2} />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="uppercase text-[10px] tracking-widest text-white/40">Special Occasion</Label>
                <select className="w-full bg-white/5 border border-white/10 text-white h-10 px-3 rounded-md text-sm outline-none focus:border-primary transition-colors">
                  <option className="bg-background">None</option>
                  <option className="bg-background">Birthday</option>
                  <option className="bg-background">Anniversary</option>
                  <option className="bg-background">Corporate</option>
                  <option className="bg-background">VIP Package</option>
                </select>
              </div>

              <div className="pt-8">
                <Button className="w-full bg-primary text-background py-8 text-xs tracking-[0.4em] font-bold uppercase hover:bg-white hover:text-background transition-all duration-500">
                  Request Reservation
                </Button>
                <p className="text-[10px] text-white/30 mt-4 text-center tracking-widest uppercase">
                  A member of our team will contact you to confirm within 24 hours.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
