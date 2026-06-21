"use client";

import React from 'react';
import { 
  CalendarCheck, 
  Utensils, 
  TrendingUp, 
  Users, 
  Bell, 
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const stats = [
    { label: "Reservations Today", value: "24", icon: CalendarCheck, change: "+12%", trend: 'up' },
    { label: "Daily Revenue", value: "SAR 18.5k", icon: TrendingUp, change: "+5.4%", trend: 'up' },
    { label: "Popular Dish", value: "Golden Lamb", icon: Utensils, change: "85 orders", trend: 'up' },
    { label: "Guest Growth", value: "1,240", icon: Users, change: "-2.1%", trend: 'down' },
  ];

  const recentReservations = [
    { id: 1, guest: "Ahmed Al-Saud", time: "7:30 PM", status: "Confirmed", guests: 4 },
    { id: 2, guest: "Sarah Miller", time: "8:00 PM", status: "Arrived", guests: 2 },
    { id: 3, guest: "Mohammed Khalid", time: "8:15 PM", status: "Pending", guests: 6 },
    { id: 4, guest: "Royal Consulate", time: "9:00 PM", status: "Confirmed", guests: 12 },
  ];

  return (
    <div className="space-y-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-4xl mb-2">Executive Overview</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase">Enterprise Command Center</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="border-border text-[10px] uppercase tracking-widest px-6 h-12 rounded-none hover:bg-primary hover:text-primary-foreground transition-all">
            View Analytics
          </Button>
          <div className="w-12 h-12 bg-primary/10 flex items-center justify-center border border-primary/20 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-all">
            <Bell className="w-5 h-5" />
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-card border-border hover:border-primary/40 transition-all duration-500 rounded-none shadow-none group">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-[10px] font-body tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">{stat.label}</CardTitle>
              <stat.icon className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-headline gold-text mb-2">{stat.value}</div>
              <div className="flex items-center space-x-1">
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3 text-primary" /> : <ArrowDownRight className="w-3 h-3 text-destructive" />}
                <p className={cn(
                  "text-[10px] font-body uppercase tracking-widest",
                  stat.trend === 'up' ? "text-primary font-bold" : "text-destructive font-bold"
                )}>
                  {stat.change}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="bg-card border-border rounded-none shadow-none h-full">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border px-8 py-6">
              <CardTitle className="font-headline text-2xl">Current Reservations</CardTitle>
              <Button variant="link" className="text-[10px] uppercase tracking-widest text-primary p-0 h-auto font-bold">View Calendar</Button>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {recentReservations.map((res) => (
                  <div key={res.id} className="flex items-center justify-between p-5 bg-background border border-border group hover:border-primary/20 transition-all cursor-pointer">
                    <div className="flex items-center space-x-5">
                      <div className="w-12 h-12 bg-primary/10 flex items-center justify-center font-headline text-xl text-primary border border-primary/20">{res.guest[0]}</div>
                      <div>
                        <p className="font-headline text-lg mb-1">{res.guest}</p>
                        <p className="text-[9px] text-muted-foreground tracking-[0.2em] uppercase font-bold">{res.guests} Guests • {res.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <span className={`text-[8px] uppercase tracking-widest px-4 py-1.5 border rounded-none font-bold ${
                        res.status === 'Arrived' ? 'border-primary text-primary bg-primary/5' : 
                        res.status === 'Pending' ? 'border-orange-500 text-orange-500 bg-orange-500/5' : 'border-border text-muted-foreground bg-accent'
                      }`}>
                        {res.status}
                      </span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-10 border-border text-[10px] tracking-widest uppercase h-14 rounded-none hover:bg-accent transition-colors font-bold">
                Load More Reservations
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-card border-border rounded-none shadow-none">
            <CardHeader className="border-b border-border px-8 py-6">
              <CardTitle className="font-headline text-2xl">Service Capacity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-10 p-8">
              <div>
                <div className="flex justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Signature Mains</span>
                  <span className="text-[10px] text-primary font-bold">65%</span>
                </div>
                <Progress value={65} className="h-1 bg-muted rounded-none" />
              </div>
              <div>
                <div className="flex justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">VIP Lounges</span>
                  <span className="text-[10px] text-primary font-bold">82%</span>
                </div>
                <Progress value={82} className="h-1 bg-muted rounded-none" />
              </div>
              <div>
                <div className="flex justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Outdoor Terrace</span>
                  <span className="text-[10px] text-primary font-bold">48%</span>
                </div>
                <Progress value={48} className="h-1 bg-muted rounded-none" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20 p-10 text-center relative overflow-hidden group rounded-none shadow-none border">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-15 transition-opacity pointer-events-none">
               <Sparkles className="w-24 h-24 text-primary" />
            </div>
            <div className="relative z-10">
              <div className="mb-8">
                <span className="font-body text-[10px] tracking-[0.4em] uppercase text-primary font-bold">AI Tool Available</span>
                <h4 className="font-headline text-2xl mt-3 italic gold-text">Creative Menu Editor</h4>
              </div>
              <p className="text-[12px] text-muted-foreground font-body leading-relaxed mb-10 px-4">
                Generate poetic, luxury descriptions for seasonal specials using the Majesty AI engine.
              </p>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-[10px] tracking-widest uppercase h-14 font-bold rounded-none shadow-lg">
                Open AI Generator
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
