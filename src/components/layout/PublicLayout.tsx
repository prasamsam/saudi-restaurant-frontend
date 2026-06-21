
"use client";

import React from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      storageKey="majesty-public-theme"
    >
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        {children}
        <Footer />
      </div>
    </ThemeProvider>
  );
};
