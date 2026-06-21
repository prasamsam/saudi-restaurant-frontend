
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Utensils, 
  CalendarDays, 
  Users, 
  LogOut,
  Sparkles,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Menu Items', href: '/admin/menu', icon: Utensils },
    { name: 'Reservations', href: '/admin/reservations', icon: CalendarDays },
    { name: 'Guest List', href: '/admin/guests', icon: Users },
  ];

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      storageKey="majesty-admin-theme"
    >
      <div className="min-h-screen bg-background text-foreground flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 bottom-0 w-64 border-r border-border bg-card/50 backdrop-blur-xl z-50 hidden lg:flex flex-col p-6">
          <div className="flex flex-col items-center mb-12">
            <span className="font-headline text-2xl gold-text font-bold">MAJESTY</span>
            <span className="text-[10px] tracking-[0.4em] text-muted-foreground -mt-1 uppercase">Management</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3 transition-all group",
                  pathname === item.href 
                    ? "bg-primary/10 text-primary border border-primary/20" 
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span className="text-xs uppercase tracking-widest font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-border space-y-4">
            <div className="p-4 bg-primary/5 rounded-none border border-primary/20">
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="w-3 h-3 text-primary" />
                <span className="text-[9px] uppercase tracking-widest text-primary font-bold">AI Assistant</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Ready to generate menu descriptions or analyze trends.
              </p>
            </div>
            <Link href="/" className="flex items-center space-x-3 px-4 py-3 text-muted-foreground hover:text-destructive transition-colors">
              <LogOut className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest">Exit CMS</span>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:pl-64 flex flex-col min-h-screen">
          {/* Top Header */}
          <header className="h-20 border-b border-border px-8 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-40">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
              <Input 
                className="bg-accent/50 border-border pl-10 text-xs tracking-widest h-11" 
                placeholder="SEARCH MANAGEMENT..." 
              />
            </div>
            <div className="flex items-center space-x-6">
               <ThemeToggle />
               <div className="text-right mr-4 hidden sm:block">
                 <p className="text-xs font-bold uppercase tracking-widest">Admin User</p>
                 <p className="text-[9px] text-muted-foreground tracking-widest uppercase">Executive Manager</p>
               </div>
               <div className="w-10 h-10 rounded-none bg-primary/20 border border-primary/40 flex items-center justify-center font-headline text-primary">A</div>
            </div>
          </header>

          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}
