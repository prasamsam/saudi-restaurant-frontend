
"use client";

import React, { useState } from 'react';
import { 
  Users as UsersIcon, 
  CheckCircle2, 
  XCircle,
  MoreVertical,
  Search,
  Calendar,
  Clock,
  User,
  Star,
  Info,
  Edit3,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from '@/lib/utils';

const mockReservations = [
  { id: 1, guest: "Ahmed Al-Saud", date: "2024-05-20", time: "19:30", guests: 4, status: "Confirmed", type: "VIP", email: "ahmed@royal.sa", phone: "+966 50 123 4567" },
  { id: 2, guest: "Sarah Miller", date: "2024-05-20", time: "20:00", guests: 2, status: "Arrived", type: "Standard", email: "sarah.m@example.com", phone: "+1 202 555 0123" },
  { id: 3, guest: "Mohammed Khalid", date: "2024-05-21", time: "20:15", guests: 6, status: "Pending", type: "Private Dining", email: "m.khalid@kadi.com", phone: "+966 55 987 6543" },
  { id: 4, guest: "Royal Consulate", date: "2024-05-21", time: "21:00", guests: 12, status: "Confirmed", type: "Event", email: "events@consulate.gov", phone: "+966 11 999 0000" },
];

export default function ReservationsCMS() {
  const [filter, setFilter] = useState("All");
  const [selectedRes, setSelectedRes] = useState<any>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl mb-1">Bookings Console</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Monitor and manage reservations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="border-border bg-accent/50 text-[10px] tracking-widest uppercase px-6 rounded-none h-11">
            Export List
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background text-[10px] tracking-widest uppercase px-6 rounded-none h-11">
            New Booking
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40" />
          <Input className="bg-card border-border pl-10 text-xs tracking-widest h-11 rounded-none" placeholder="SEARCH GUESTS..." />
        </div>
        <div className="flex bg-card border border-border p-1 rounded-none">
          {["All", "Pending", "Confirmed", "Arrived"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={cn(
                "px-4 py-2 text-[9px] uppercase tracking-widest rounded-none transition-all",
                filter === tab ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockReservations.map((res) => (
          <Card key={res.id} className="bg-card border-border hover:border-primary/20 transition-all group overflow-hidden rounded-none shadow-none cursor-pointer" onClick={() => { setSelectedRes(res); setIsEditMode(false); }}>
            <CardContent className="p-0">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center">
                <div className="w-full lg:w-40 bg-accent/30 p-6 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-border">
                  <span className="font-headline text-2xl gold-text">{res.time}</span>
                  <span className="text-[9px] uppercase tracking-widest text-muted-foreground mt-1">{res.date}</span>
                </div>

                <div className="flex-1 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary font-headline border border-primary/20">
                      {res.guest[0]}
                    </div>
                    <div>
                      <h4 className="font-headline text-lg group-hover:text-primary transition-colors">{res.guest}</h4>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="flex items-center text-[10px] text-muted-foreground uppercase tracking-widest">
                          <UsersIcon className="w-3 h-3 mr-1" /> {res.guests} Guests
                        </span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span className="text-[10px] text-primary uppercase tracking-widest">{res.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right mr-4">
                      <span className={cn(
                        "text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1 border rounded-none",
                        res.status === 'Confirmed' ? 'border-primary/40 text-primary' : 
                        res.status === 'Pending' ? 'border-orange-500/40 text-orange-500' :
                        'border-border text-muted-foreground'
                      )}>
                        {res.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-none bg-accent hover:bg-primary hover:text-primary-foreground transition-all">
                        <CheckCircle2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-none bg-accent hover:bg-destructive hover:text-destructive-foreground transition-all">
                        <XCircle className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-none hover:text-primary transition-colors">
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

      <Dialog open={!!selectedRes} onOpenChange={(open) => !open && setSelectedRes(null)}>
        <DialogContent className="bg-card border-border text-foreground max-w-2xl rounded-none p-0 overflow-hidden">
          <DialogHeader className="p-8 border-b border-border bg-accent/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center font-headline text-3xl">
                  {selectedRes?.guest[0]}
                </div>
                <div>
                  <DialogTitle className="font-headline text-3xl mb-1">{selectedRes?.guest}</DialogTitle>
                  <p className="text-[10px] uppercase tracking-widest text-primary font-bold">Reservation Profile</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsEditMode(!isEditMode)}
                className={cn("w-10 h-10 rounded-none border border-border", isEditMode && "bg-primary text-primary-foreground")}
              >
                {isEditMode ? <Check className="w-5 h-5" /> : <Edit3 className="w-5 h-5" />}
              </Button>
            </div>
          </DialogHeader>

          <div className="p-8 space-y-8">
            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="space-y-1">
                  <Label className="text-[8px] uppercase tracking-widest text-muted-foreground font-bold">Appointment Details</Label>
                  {isEditMode ? (
                    <div className="grid grid-cols-2 gap-2">
                       <Input className="bg-background border-border rounded-none h-10 text-[10px]" defaultValue={selectedRes?.date} />
                       <Input className="bg-background border-border rounded-none h-10 text-[10px]" defaultValue={selectedRes?.time} />
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 text-sm font-bold">
                       <Calendar className="w-3.5 h-3.5 text-primary" />
                       <span>{selectedRes?.date}</span>
                       <span className="text-muted-foreground/30">|</span>
                       <Clock className="w-3.5 h-3.5 text-primary" />
                       <span>{selectedRes?.time}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <Label className="text-[8px] uppercase tracking-widest text-muted-foreground font-bold">Party Size & Type</Label>
                  {isEditMode ? (
                    <div className="grid grid-cols-2 gap-2">
                      <Input type="number" className="bg-background border-border rounded-none h-10 text-[10px]" defaultValue={selectedRes?.guests} />
                      <Select defaultValue={selectedRes?.type}>
                        <SelectTrigger className="bg-background border-border rounded-none h-10 text-[10px] uppercase">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-none">
                          <SelectItem value="Standard">Standard</SelectItem>
                          <SelectItem value="VIP">VIP</SelectItem>
                          <SelectItem value="Private Dining">Private Dining</SelectItem>
                          <SelectItem value="Event">Event</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3 text-sm font-bold">
                       <UsersIcon className="w-3.5 h-3.5 text-primary" />
                       <span>{selectedRes?.guests} Guests</span>
                       <span className="text-muted-foreground/30">|</span>
                       <Star className="w-3.5 h-3.5 text-primary" />
                       <span className="uppercase tracking-widest text-[10px]">{selectedRes?.type}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-1">
                  <Label className="text-[8px] uppercase tracking-widest text-muted-foreground font-bold">Contact Channel</Label>
                  {isEditMode ? (
                    <div className="space-y-2">
                      <Input className="bg-background border-border rounded-none h-10 text-[10px]" defaultValue={selectedRes?.email} />
                      <Input className="bg-background border-border rounded-none h-10 text-[10px]" defaultValue={selectedRes?.phone} />
                    </div>
                  ) : (
                    <div className="space-y-2">
                       <p className="text-xs font-bold">{selectedRes?.email}</p>
                       <p className="text-xs text-muted-foreground">{selectedRes?.phone}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <Label className="text-[8px] uppercase tracking-widest text-muted-foreground font-bold">Executive Status</Label>
                  {isEditMode ? (
                    <Select defaultValue={selectedRes?.status}>
                      <SelectTrigger className="bg-background border-border rounded-none h-10 text-[10px] uppercase">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-none">
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Confirmed">Confirmed</SelectItem>
                        <SelectItem value="Arrived">Arrived</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="flex items-center space-x-2">
                       <Info className="w-3.5 h-3.5 text-primary" />
                       <span className="text-[9px] uppercase tracking-widest font-bold px-3 py-1 border border-primary/20 bg-primary/5 text-primary">
                         {selectedRes?.status}
                       </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <Label className="text-[8px] uppercase tracking-widest text-muted-foreground font-bold mb-3 block">Internal Briefing Notes</Label>
              {isEditMode ? (
                <Textarea className="bg-background border-border rounded-none min-h-[100px] text-[10px]" placeholder="Add operational notes for the service team..." />
              ) : (
                <p className="text-xs italic text-muted-foreground leading-relaxed">
                  "Guest has requested a terrace table with a view of the skyline. Noted for Saudi National Day special arrangements."
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="bg-accent/10 border-t border-border p-6 flex items-center justify-between">
            <Button variant="ghost" className="text-[9px] uppercase tracking-widest font-bold hover:text-destructive" onClick={() => setSelectedRes(null)}>
              Close Brief
            </Button>
            {isEditMode && (
              <Button className="bg-primary text-primary-foreground rounded-none text-[9px] uppercase tracking-widest h-11 px-8 font-bold" onClick={() => setIsEditMode(false)}>
                Finalize Changes
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
