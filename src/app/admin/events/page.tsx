"use client";

import React from 'react';
import { 
  Calendar, 
  Users, 
  MapPin, 
  CheckCircle2, 
  Clock,
  MoreVertical,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const mockEvents = [
  { id: 1, name: "Saudi National Day Gala", date: "Sep 23, 2024", guests: 120, status: "Confirmed", type: "Corporate" },
  { id: 2, name: "Vision 2030 Summit Dinner", date: "Oct 12, 2024", guests: 50, status: "Pending", type: "Government" },
  { id: 3, name: "Wedding of Al-Faisal", date: "Nov 05, 2024", guests: 200, status: "Planned", type: "Social" },
  { id: 4, name: "Riyadh Tech Night", date: "Dec 15, 2024", guests: 80, status: "Inquiry", type: "Corporate" },
];

export default function EventsCMS() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="font-headline text-3xl mb-1">Event Curation</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Private & Corporate Bookings</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-11">
          <Plus className="w-4 h-4 mr-2" /> New Event Entry
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockEvents.map((event) => (
          <Card key={event.id} className="bg-card border-border hover:border-primary/30 transition-all rounded-none shadow-none group relative">
            <CardHeader className="border-b border-border p-6 flex flex-row items-center justify-between">
              <span className={cn(
                "text-[8px] uppercase tracking-widest font-bold px-3 py-1 border rounded-none",
                event.status === 'Confirmed' ? 'border-primary text-primary bg-primary/5' : 
                event.status === 'Pending' ? 'border-orange-500 text-orange-500' : 'border-border text-muted-foreground'
              )}>
                {event.status}
              </span>
              <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground/30 hover:text-foreground">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="p-6">
              <h3 className="font-headline text-xl mb-4 group-hover:text-primary transition-colors min-h-[56px]">{event.name}</h3>
              <div className="space-y-3">
                <div className="flex items-center text-[10px] text-muted-foreground uppercase tracking-widest">
                  <Calendar className="w-3.5 h-3.5 mr-2 text-primary" /> {event.date}
                </div>
                <div className="flex items-center text-[10px] text-muted-foreground uppercase tracking-widest">
                  <Users className="w-3.5 h-3.5 mr-2 text-primary" /> {event.guests} Capacity
                </div>
                <div className="flex items-center text-[10px] text-muted-foreground uppercase tracking-widest">
                  <MapPin className="w-3.5 h-3.5 mr-2 text-primary" /> Royal Ballroom
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-border flex justify-between items-center">
                 <span className="text-[9px] text-primary uppercase font-bold tracking-widest">{event.type}</span>
                 <Button variant="link" className="text-[9px] uppercase tracking-widest p-0 h-auto text-foreground hover:text-primary">Details →</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
