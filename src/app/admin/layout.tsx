"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Utensils, 
  CalendarDays, 
  Users, 
  Image as ImageIcon,
  Sparkles,
  Search,
  LogOut,
  Settings,
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";

const NavContent = () => {
  const pathname = usePathname();
  const { state, toggleSidebar } = useSidebar();

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Menu Items', href: '/admin/menu', icon: Utensils },
    { name: 'Reservations', href: '/admin/reservations', icon: CalendarDays },
    { name: 'Guest List', href: '/admin/guests', icon: Users },
    { name: 'Gallery CMS', href: '/admin/gallery', icon: ImageIcon },
    { name: 'Events CMS', href: '/admin/events', icon: Star },
  ];

  return (
    <>
      <SidebarHeader className="h-24 flex items-center justify-between border-b border-border px-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 bg-primary shrink-0 flex items-center justify-center font-headline text-primary-foreground font-bold text-xl">M</div>
          <div className={cn(
            "flex flex-col transition-all duration-300",
            state === "collapsed" ? "opacity-0 w-0" : "opacity-100 w-auto"
          )}>
            <span className="font-headline text-xl gold-text font-bold leading-none tracking-tight">MAJESTY</span>
            <span className="text-[7px] tracking-[0.4em] text-muted-foreground uppercase font-bold">Executive</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-2 py-6">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[8px] uppercase tracking-[0.3em] px-4 mb-4 text-muted-foreground/50 font-bold">Core Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.name}
                    className={cn(
                      "h-12 px-4 transition-all duration-300 rounded-none group/btn",
                      pathname === item.href 
                        ? "bg-primary/5 text-primary border-r-2 border-primary" 
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon className={cn(
                        "w-4 h-4 transition-transform group-hover/btn:scale-110",
                        pathname === item.href ? "text-primary" : "text-muted-foreground/60"
                      )} />
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold ml-3">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-8">
          <SidebarGroupContent>
             <div className="px-3 group-data-[collapsible=icon]:hidden">
                <div className="p-5 bg-primary/[0.03] border border-primary/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Sparkles className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-[8px] uppercase tracking-widest text-primary font-bold">AI Concierge</span>
                  </div>
                  <p className="text-[9px] text-muted-foreground leading-relaxed uppercase tracking-wider font-medium">
                    Analysis engine active. <br/>Awaiting commands.
                  </p>
                </div>
             </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border p-2">
        <SidebarMenu className="gap-1">
          <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="Settings" className="h-12 rounded-none text-muted-foreground hover:text-foreground">
                <Link href="/admin/settings">
                  <Settings className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold ml-3">System</span>
                </Link>
             </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <SidebarMenuButton asChild tooltip="Logout" className="h-12 rounded-none text-muted-foreground hover:text-destructive">
                <Link href="/">
                  <LogOut className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold ml-3">Exit</span>
                </Link>
             </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </>
  );
};

const Header = () => {
  const { state, toggleSidebar } = useSidebar();
  
  return (
    <header className="h-24 border-b border-border px-8 flex items-center justify-between sticky top-0 bg-background/90 backdrop-blur-xl z-40 transition-all">
      <div className="flex items-center gap-8">
        {/* Bespoke Toggle Button */}
        <button 
          onClick={toggleSidebar}
          className="group relative flex items-center justify-center w-12 h-12 border border-border hover:border-primary/50 transition-all duration-500 bg-card/30"
          aria-label="Toggle Sidebar"
        >
          <div className="flex flex-col justify-between w-4 h-3 overflow-hidden">
            <span className={cn(
              "h-[1px] bg-foreground transition-all duration-500 ease-in-out",
              state === "collapsed" ? "w-full" : "w-1/2"
            )} />
            <span className={cn(
              "h-[1px] bg-foreground transition-all duration-500 ease-in-out",
              state === "collapsed" ? "w-2/3" : "w-full"
            )} />
            <span className={cn(
              "h-[1px] bg-foreground transition-all duration-500 ease-in-out",
              state === "collapsed" ? "w-full" : "w-3/4"
            )} />
          </div>
          <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500" />
        </button>

        <div className="relative max-w-md w-72 hidden md:block group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
          <Input 
            className="bg-accent/30 border-border pl-11 text-[9px] tracking-[0.2em] h-12 rounded-none focus-visible:ring-primary/20 focus-visible:bg-accent/50 transition-all uppercase placeholder:text-muted-foreground/30" 
            placeholder="COMMAND CENTER SEARCH..." 
          />
        </div>
      </div>

      <div className="flex items-center space-x-8">
         <ThemeToggle />
         <div className="h-8 w-[1px] bg-border hidden sm:block" />
         <div className="text-right hidden sm:block">
           <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground">Royal Admin</p>
           <p className="text-[8px] text-primary tracking-[0.3em] uppercase font-bold mt-1 italic">Executive Manager</p>
         </div>
         <div className="relative group">
           <div className="w-12 h-12 bg-primary/5 border border-primary/20 flex items-center justify-center font-headline text-xl text-primary font-bold relative z-10 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 cursor-pointer">
             A
           </div>
           <div className="absolute -inset-1 border border-primary/10 group-hover:border-primary/30 transition-all duration-500 -z-0" />
         </div>
      </div>
    </header>
  );
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      storageKey="majesty-admin-theme"
    >
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background text-foreground">
          <Sidebar collapsible="icon" className="border-r border-border bg-card/40 backdrop-blur-3xl">
            <NavContent />
          </Sidebar>

          <SidebarInset className="flex flex-col flex-1 bg-background relative">
            <Header />
            <main className="p-8 lg:p-16 max-w-[1800px] mx-auto w-full min-h-[calc(100vh-6rem)]">
              {children}
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
