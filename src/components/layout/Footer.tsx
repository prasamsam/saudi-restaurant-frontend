import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border pt-24 pb-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="flex flex-col">
            <span className="font-headline text-3xl gold-text mb-6">MAJESTY</span>
            <p className="text-sm text-muted-foreground leading-relaxed font-body mb-8">
              Defining the future of luxury hospitality in Saudi Arabia. Experience excellence in every bite.
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bronze-border flex items-center justify-center text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer">IG</div>
              <div className="w-10 h-10 bronze-border flex items-center justify-center text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer">TW</div>
              <div className="w-10 h-10 bronze-border flex items-center justify-center text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer">FB</div>
            </div>
          </div>

          <div>
            <h4 className="font-body text-xs tracking-[0.3em] uppercase text-foreground/80 mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/menu" className="text-sm text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Menu</Link></li>
              <li><Link href="/reservations" className="text-sm text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Reservations</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Our Story</Link></li>
              <li><Link href="/events" className="text-sm text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Private Events</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-body text-xs tracking-[0.3em] uppercase text-foreground/80 mb-8">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <li>King Fahd Road, Al-Sahafa District <br />Riyadh, Saudi Arabia</li>
              <li>info@majestybistro.com</li>
              <li>+966 11 234 5678</li>
            </ul>
          </div>

          <div>
            <h4 className="font-body text-xs tracking-[0.3em] uppercase text-foreground/80 mb-8">Hours</h4>
            <ul className="space-y-4 text-sm text-muted-foreground uppercase tracking-widest">
              <li>Dinner: 6:00 PM — 11:30 PM</li>
              <li>Lunch: 12:00 PM — 3:30 PM</li>
              <li>Friday Brunch: 1:00 PM — 4:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-border pt-12">
          <p className="text-[10px] tracking-widest uppercase text-muted-foreground/60 mb-4 md:mb-0">
            © 2024 Majesty Bistro. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-8 text-[10px] tracking-widest uppercase text-muted-foreground/60">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};