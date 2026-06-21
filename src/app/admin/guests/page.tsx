"use client";

import React from 'react';
import { 
  Users, 
  Mail, 
  Phone, 
  Star, 
  Search,
  Download,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const mockGuests = [
  { id: 1, name: "Ahmed Al-Saud", email: "ahmed@royal.sa", phone: "+966 50 123 4567", totalSpent: "SAR 12,450", visits: 14, type: "VIP" },
  { id: 2, name: "Sarah Miller", email: "sarah.m@example.com", phone: "+1 202 555 0123", totalSpent: "SAR 2,100", visits: 3, type: "Standard" },
  { id: 3, name: "Mohammed Khalid", email: "m.khalid@kadi.com", phone: "+966 55 987 6543", totalSpent: "SAR 8,920", visits: 8, type: "Corporate" },
  { id: 4, name: "Dr. Laila Benson", email: "lb@clinic.ae", phone: "+971 4 321 0987", totalSpent: "SAR 4,500", visits: 5, type: "Standard" },
];

export default function GuestsCMS() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl mb-1">Guest Relations</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Executive Guest List Management</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-11">
          <Download className="w-4 h-4 mr-2" /> Export Guest Data
        </Button>
      </div>

      <div className="flex items-center space-x-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40" />
          <Input className="bg-card border-border pl-10 text-[10px] tracking-widest h-11 rounded-none" placeholder="SEARCH GUESTS..." />
        </div>
      </div>

      <div className="bg-card border border-border rounded-none overflow-hidden shadow-none">
        <Table>
          <TableHeader className="bg-accent/50">
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground pl-8">Guest Profile</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Type</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground text-center">Visits</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Lifetime Value</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground text-right pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockGuests.map((guest) => (
              <TableRow key={guest.id} className="border-border group hover:bg-accent/30 transition-colors">
                <TableCell className="pl-8 py-5">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-10 h-10 rounded-none border border-border">
                      <AvatarFallback className="bg-primary/5 text-primary font-headline text-lg">{guest.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-headline text-base leading-none mb-1">{guest.name}</h4>
                      <div className="flex items-center space-x-3 text-[9px] text-muted-foreground uppercase tracking-widest">
                        <span className="flex items-center"><Mail className="w-2.5 h-2.5 mr-1" /> {guest.email}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span className="flex items-center"><Phone className="w-2.5 h-2.5 mr-1" /> {guest.phone}</span>
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`text-[9px] uppercase tracking-widest px-3 py-1 border rounded-none ${
                    guest.type === 'VIP' ? 'border-primary text-primary bg-primary/5' : 
                    guest.type === 'Corporate' ? 'border-blue-500 text-blue-500 bg-blue-500/5' : 'border-border text-muted-foreground'
                  }`}>
                    {guest.type}
                  </span>
                </TableCell>
                <TableCell className="text-center font-bold text-xs">{guest.visits}</TableCell>
                <TableCell className="text-xs font-bold gold-text">{guest.totalSpent}</TableCell>
                <TableCell className="text-right pr-8">
                  <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground/30 hover:text-primary transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
