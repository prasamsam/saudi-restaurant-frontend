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
  ChevronLeft,
  Settings,
  Star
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
} from "@/components/ui/sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Menu Items', href: '/admin/menu', icon: Utensils },
    { name: 'Reservations', href: '/admin/reservations', icon: CalendarDays },
    { name: 'Guest List', href: '/admin/guests', icon: Users },
    { name: 'Gallery CMS', href: '/admin/gallery', icon: ImageIcon },
    { name: 'Events CMS', href: '/admin/events', icon: Star },
  ];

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
          <Sidebar collapsible="icon" className="border-r border-border bg-card/50 backdrop-blur-xl">
            <SidebarHeader className="h-20 flex items-center justify-center border-b border-border">
              <div className="flex items-center gap-2 px-4 group-data-[collapsible=icon]:px-0">
                <div className="w-8 h-8 bg-primary rounded-none flex items-center justify-center font-headline text-primary-foreground font-bold shrink-0">M</div>
                <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                  <span className="font-headline text-lg gold-text font-bold leading-none">MAJESTY</span>
                  <span className="text-[8px] tracking-[0.3em] text-muted-foreground uppercase">Management</span>
                </div>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel className="text-[9px] uppercase tracking-widest px-4 mb-2">Main Navigation</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navItems.map((item) => (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={pathname === item.href}
                          tooltip={item.name}
                          className={cn(
                            "h-11 px-4 transition-all rounded-none",
                            pathname === item.href 
                              ? "bg-primary/10 text-primary border-l-2 border-primary" 
                              : "text-muted-foreground hover:text-foreground hover:bg-accent"
                          )}
                        >
                          <Link href={item.href}>
                            <item.icon className="w-4 h-4" />
                            <span className="text-[11px] uppercase tracking-widest font-medium ml-2">{item.name}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <SidebarGroup className="mt-auto">
                <SidebarGroupContent>
                   <div className="px-4 py-4 group-data-[collapsible=icon]:hidden">
                      <div className="p-4 bg-primary/5 rounded-none border border-primary/20">
                        <div className="flex items-center space-x-2 mb-2">
                          <Sparkles className="w-3 h-3 text-primary" />
                          <span className="text-[9px] uppercase tracking-widest text-primary font-bold">AI Assistant</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">
                          Ready to generate menu descriptions or analyze trends.
                        </p>
                      </div>
                   </div>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t border-border p-2">
              <SidebarMenu>
                <SidebarMenuItem>
                   <SidebarMenuButton asChild tooltip="Settings" className="h-11 rounded-none text-muted-foreground hover:text-foreground">
                      <Link href="/admin/settings">
                        <Settings className="w-4 h-4" />
                        <span className="text-[11px] uppercase tracking-widest font-medium ml-2">Settings</span>
                      </Link>
                   </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                   <SidebarMenuButton asChild tooltip="Logout" className="h-11 rounded-none text-muted-foreground hover:text-destructive">
                      <Link href="/">
                        <LogOut className="w-4 h-4" />
                        <span className="text-[11px] uppercase tracking-widest font-medium ml-2">Exit CMS</span>
                      </Link>
                   </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>

          <SidebarInset className="flex flex-col flex-1 bg-background">
            <header className="h-20 border-b border-border px-8 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-40">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <div className="relative max-w-md w-64 hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                  <Input 
                    className="bg-accent/50 border-border pl-10 text-[10px] tracking-widest h-10 rounded-none focus-visible:ring-primary/30" 
                    placeholder="SEARCH CMS..." 
                  />
                </div>
              </div>
              <div className="flex items-center space-x-6">
                 <ThemeToggle />
                 <div className="text-right hidden sm:block">
                   <p className="text-[10px] font-bold uppercase tracking-widest">Admin User</p>
                   <p className="text-[8px] text-muted-foreground tracking-widest uppercase">Executive Manager</p>
                 </div>
                 <div className="w-10 h-10 rounded-none bg-primary/20 border border-primary/40 flex items-center justify-center font-headline text-primary font-bold">A</div>
              </div>
            </header>

            <main className="p-8 lg:p-12 max-w-[1600px] mx-auto w-full">
              {children}
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
