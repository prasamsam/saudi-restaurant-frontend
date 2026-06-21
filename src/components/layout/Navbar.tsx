
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'EN' | 'AR'>('EN');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Reservations', href: '/reservations' },
    { name: 'Events', href: '/events' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 lg:px-12",
        isScrolled ? "nav-blur py-4 border-b border-border" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center">
          <span className="font-headline text-2xl lg:text-3xl font-bold gold-text tracking-tighter">MAJESTY</span>
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-foreground/60 -mt-1">BISTRO</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-body text-sm uppercase tracking-widest text-foreground/70 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          <button 
            onClick={() => setLanguage(l => l === 'EN' ? 'AR' : 'EN')}
            className="flex items-center space-x-1 font-body text-xs text-foreground/60 hover:text-foreground transition-colors uppercase tracking-widest"
          >
            <Globe className="w-3 h-3" />
            <span>{language}</span>
          </button>
          
          <ThemeToggle />

          <Link href="/reservations">
            <Button variant="outline" className="bronze-border text-xs uppercase tracking-[0.2em] px-8 hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-none h-10">
              Book Now
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center space-x-4">
          <ThemeToggle />
          <button
            className="text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-background/95 backdrop-blur-xl z-[-1] flex flex-col items-center justify-center transition-all duration-500 lg:hidden",
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
      >
        <div className="flex flex-col items-center space-y-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="font-headline text-3xl uppercase tracking-widest hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button variant="outline" className="mt-8 bronze-border px-12 rounded-none">
            RESERVE A TABLE
          </Button>
        </div>
      </div>
    </nav>
  );
};
