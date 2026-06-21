
"use client";

import React from 'react';
import { 
  Users, 
  CalendarCheck, 
  Utensils, 
  TrendingUp, 
  Bell, 
  ChevronRight,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function AdminDashboard() {
  const stats = [
    { label: "Reservations Today", value: "24", icon: CalendarCheck, change: "+12%" },
    { label: "Daily Revenue", value: "SAR 18.5k", icon: TrendingUp, change: "+5.4%" },
    { label: "Popular Dish", value: "Golden Lamb", icon: Utensils, change: "85 orders" },
    { label: "Guest Growth", value: "1,240", icon: Users, change: "+24% mo/mo" },
  ];

  const recentReservations = [
    { id: 1, guest: "Ahmed Al-Saud", time: "7:30 PM", status: "Confirmed", guests: 4 },
    { id: 2, guest: "Sarah Miller", time: "8:00 PM", status: "Arrived", guests: 2 },
    { id: 3, guest: "Mohammed Khalid", time: "8:15 PM", status: "Pending", guests: 6 },
    { id: 4, guest: "Royal Consulate", time: "9:00 PM", status: "Confirmed", guests: 12 },
  ];

  return (
    <div className="min-h-screen bg-background p-8 pt-24 lg:pl-72">
      <header className="flex items-center justify-between mb-12">
        <div>
          <h1 className="font-headline text-3xl mb-2">Majesty Admin</h1>
          <p className="text-white/40 text-sm font-body uppercase tracking-widest">Enterprise Command Center</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="bronze-border text-xs uppercase tracking-widest px-6">
            <Plus className="w-4 h-4 mr-2" /> New Entry
          </Button>
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/40 cursor-pointer">
            <Bell className="w-5 h-5 text-primary" />
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-card border-white/5 hover:border-primary/20 transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-body tracking-[0.2em] uppercase text-white/40">{stat.label}</CardTitle>
              <stat.icon className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-headline gold-text">{stat.value}</div>
              <p className="text-[10px] text-primary mt-1 font-body">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Reservations List */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-white/5">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-headline text-xl">Current Reservations</CardTitle>
              <Button variant="link" className="text-xs uppercase tracking-widest text-primary p-0">View Calendar</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentReservations.map((res) => (
                  <div key={res.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-lg group hover:border-primary/20 transition-all cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center font-headline text-secondary">{res.guest[0]}</div>
                      <div>
                        <p className="font-headline text-sm">{res.guest}</p>
                        <p className="text-[10px] text-white/40 tracking-widest uppercase">{res.guests} Guests • {res.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`text-[9px] uppercase tracking-widest px-3 py-1 rounded-full border ${
                        res.status === 'Arrived' ? 'border-primary text-primary' : 
                        res.status === 'Pending' ? 'border-orange-500 text-orange-500' : 'border-white/10 text-white/40'
                      }`}>
                        {res.status}
                      </span>
                      <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory / Popularity */}
        <div className="space-y-8">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Top Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/60">Signature Mains</span>
                  <span className="text-[10px] text-primary">65%</span>
                </div>
                <Progress value={65} className="h-1 bg-white/5" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/60">VIP Lounges</span>
                  <span className="text-[10px] text-primary">82%</span>
                </div>
                <Progress value={82} className="h-1 bg-white/5" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/60">Mocktail Bar</span>
                  <span className="text-[10px] text-primary">48%</span>
                </div>
                <Progress value={48} className="h-1 bg-white/5" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/5 p-8 text-center">
            <div className="mb-6">
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-primary">AI Tool Available</span>
              <h4 className="font-headline text-lg mt-2">Generate Menu Descriptions</h4>
            </div>
            <p className="text-xs text-white/40 font-body leading-loose mb-6">
              Use our custom AI engine to craft poetic descriptions for your seasonal specials.
            </p>
            <Button className="w-full bg-secondary/20 hover:bg-secondary text-white border border-secondary/40 text-[10px] tracking-widest uppercase py-6">
              Open AI Generator
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
