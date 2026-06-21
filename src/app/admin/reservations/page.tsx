
"use client";

import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Users as UsersIcon, 
  ChevronRight, 
  CheckCircle2, 
  XCircle,
  Clock3,
  Search,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const mockReservations = [
  { id: 1, guest: "Ahmed Al-Saud", date: "2024-05-20", time: "19:30", guests: 4, status: "Confirmed", type: "VIP" },
  { id: 2, guest: "Sarah Miller", date: "2024-05-20", time: "20:00", guests: 2, status: "Arrived", type: "Standard" },
  { id: 3, guest: "Mohammed Khalid", date: "2024-05-21", time: "20:15", guests: 6, status: "Pending", type: "Private Dining" },
  { id: 4, guest: "Royal Consulate", date: "2024-05-21", time: "21:00", guests: 12, status: "Confirmed", type: "Event" },
];

export default function ReservationsCMS() {
  const [filter, setFilter] = useState("All");

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl mb-1">Bookings Console</h1>
          <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase">Monitor and manage reservations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="border-white/5 bg-white/5 text-[10px] tracking-widest uppercase px-6">
            Export List
          </Button>
          <Button className="bg-primary text-background hover:bg-white text-[10px] tracking-widest uppercase px-6">
            New Booking
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <Input className="bg-card border-white/5 pl-10 text-xs tracking-widest" placeholder="SEARCH GUESTS..." />
        </div>
        <div className="flex bg-card border border-white/5 p-1 rounded-lg">
          {["All", "Pending", "Confirmed", "Arrived"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={cn(
                "px-4 py-2 text-[9px] uppercase tracking-widest rounded-md transition-all",
                filter === tab ? "bg-primary text-background font-bold" : "text-white/40 hover:text-white"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockReservations.map((res) => (
          <Card key={res.id} className="bg-card border-white/5 hover:border-primary/20 transition-all group overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center">
                {/* Time Indicator */}
                <div className="w-full lg:w-40 bg-white/5 p-6 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-white/5">
                  <span className="font-headline text-2xl gold-text">{res.time}</span>
                  <span className="text-[9px] uppercase tracking-widest text-white/40 mt-1">{res.date}</span>
                </div>

                {/* Guest Info */}
                <div className="flex-1 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-headline border border-secondary/20">
                      {res.guest[0]}
                    </div>
                    <div>
                      <h4 className="font-headline text-lg group-hover:text-primary transition-colors">{res.guest}</h4>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="flex items-center text-[10px] text-white/40 uppercase tracking-widest">
                          <UsersIcon className="w-3 h-3 mr-1" /> {res.guests} Guests
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/10" />
                        <span className="text-[10px] text-primary uppercase tracking-widest">{res.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right mr-4">
                      <span className={cn(
                        "text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1 rounded-full border",
                        res.status === 'Confirmed' ? 'border-primary/40 text-primary' : 
                        res.status === 'Pending' ? 'border-orange-500/40 text-orange-500' :
                        'border-white/20 text-white/60'
                      )}>
                        {res.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary hover:text-background transition-all">
                        <CheckCircle2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full bg-white/5 hover:bg-destructive transition-all">
                        <XCircle className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full bg-white/5 hover:text-primary">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
