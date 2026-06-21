"use client";

import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  Tag, 
  Plus, 
  Edit2, 
  Trash2, 
  Settings2,
  CheckCircle2,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const initialEvents = [
  { id: 1, name: "Saudi National Day Gala", date: "2024-09-23", guests: 120, status: "Confirmed", type: "Corporate", description: "Grand annual celebration with royal representatives." },
  { id: 2, name: "Vision 2030 Summit Dinner", date: "2024-10-12", guests: 50, status: "Pending", type: "Government", description: "Strategic dinner for economic development committee." },
  { id: 3, name: "Wedding of Al-Faisal", date: "2024-11-05", guests: 200, status: "Planned", type: "Social", description: "Traditional luxury wedding reception." },
  { id: 4, name: "Riyadh Tech Night", date: "2024-12-15", guests: 80, status: "Inquiry", type: "Corporate", description: "Networking event for regional startups." },
];

const defaultCategories = ["Corporate", "Government", "Social", "Diplomatic", "Wedding"];

export default function EventsCMS() {
  const [events, setEvents] = useState(initialEvents);
  const [categories, setCategories] = useState(defaultCategories);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any>(null);

  const handleSaveEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const eventData = {
      id: editingEvent ? editingEvent.id : events.length + 1,
      name: formData.get('name'),
      date: formData.get('date'),
      guests: formData.get('guests'),
      status: formData.get('status'),
      type: formData.get('type'),
      description: formData.get('description'),
    };

    if (editingEvent) {
      setEvents(events.map(ev => ev.id === editingEvent.id ? eventData : ev));
    } else {
      setEvents([...events, eventData]);
    }
    setIsDialogOpen(false);
    setEditingEvent(null);
  };

  const openEditDialog = (event: any) => {
    setEditingEvent(event);
    setIsDialogOpen(true);
  };

  const deleteEvent = (id: number) => {
    setEvents(events.filter(ev => ev.id !== id));
  };

  const addCategory = () => {
    if (newCategoryName && !categories.includes(newCategoryName)) {
      setCategories([...categories, newCategoryName]);
      setNewCategoryName("");
    }
  };

  const removeCategory = (cat: string) => {
    setCategories(categories.filter(c => c !== cat));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="font-headline text-3xl mb-1">Event Curation</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Private & Corporate Bookings</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-border text-[10px] tracking-widest uppercase px-6 rounded-none h-11 font-bold">
                <Settings2 className="w-4 h-4 mr-2" /> Categories
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border rounded-none max-w-md">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Event Categories</DialogTitle>
              </DialogHeader>
              <div className="py-6 space-y-6">
                <div className="flex space-x-2">
                  <Input 
                    value={newCategoryName} 
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="New event category..." 
                    className="bg-background border-border rounded-none text-xs"
                  />
                  <Button onClick={addCategory} className="bg-primary text-primary-foreground rounded-none px-4">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                  {categories.map((cat) => (
                    <div key={cat} className="flex items-center justify-between p-3 bg-accent/20 border border-border group">
                      <div className="flex items-center">
                        <Tag className="w-3 h-3 mr-3 text-primary" />
                        <span className="text-[10px] uppercase tracking-widest font-bold">{cat}</span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="w-6 h-6 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
                        onClick={() => removeCategory(cat)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) setEditingEvent(null);
          }}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-11 font-bold">
                <Plus className="w-4 h-4 mr-2" /> New Event Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border text-foreground rounded-none max-w-2xl overflow-y-auto max-h-[90vh]">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">{editingEvent ? 'Edit Event Brief' : 'New Event Entry'}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSaveEvent} className="space-y-8 py-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Event Name</Label>
                      <Input name="name" defaultValue={editingEvent?.name} required className="bg-background border-border rounded-none h-11" placeholder="e.g. Royal Anniversary Gala" />
                    </div>
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Category Type</Label>
                      <Select name="type" defaultValue={editingEvent?.type || categories[0]}>
                        <SelectTrigger className="w-full bg-background border-border rounded-none h-11 text-xs uppercase tracking-widest font-bold">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-border">
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat} className="text-[10px] uppercase tracking-widest">{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Capacity (Guests)</Label>
                      <Input name="guests" type="number" defaultValue={editingEvent?.guests} required className="bg-background border-border rounded-none h-11" placeholder="0" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Event Date</Label>
                      <Input name="date" type="date" defaultValue={editingEvent?.date} required className="bg-background border-border rounded-none h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Operational Status</Label>
                      <Select name="status" defaultValue={editingEvent?.status || "Pending"}>
                        <SelectTrigger className="w-full bg-background border-border rounded-none h-11 text-xs uppercase tracking-widest font-bold">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-border">
                          <SelectItem value="Inquiry" className="text-[10px] uppercase tracking-widest">Inquiry</SelectItem>
                          <SelectItem value="Planned" className="text-[10px] uppercase tracking-widest">Planned</SelectItem>
                          <SelectItem value="Pending" className="text-[10px] uppercase tracking-widest">Pending</SelectItem>
                          <SelectItem value="Confirmed" className="text-[10px] uppercase tracking-widest">Confirmed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Executive Briefing (Notes)</Label>
                  <Textarea name="description" defaultValue={editingEvent?.description} className="bg-background border-border rounded-none min-h-[120px] text-xs leading-relaxed" placeholder="Add detailed requirements or special requests..." />
                </div>

                <DialogFooter className="pt-6 border-t border-border">
                  <Button type="submit" className="w-full bg-primary text-primary-foreground tracking-widest uppercase text-xs font-bold py-7 rounded-none">
                    {editingEvent ? 'Finalize Changes' : 'Record Event Entry'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="bg-card border-border hover:border-primary/30 transition-all rounded-none shadow-none group relative overflow-hidden">
            <CardHeader className="border-b border-border p-6 flex flex-row items-center justify-between">
              <span className={cn(
                "text-[8px] uppercase tracking-widest font-bold px-3 py-1 border rounded-none",
                event.status === 'Confirmed' ? 'border-primary text-primary bg-primary/5' : 
                event.status === 'Pending' ? 'border-orange-500 text-orange-500 bg-orange-500/5' : 
                event.status === 'Inquiry' ? 'border-blue-500 text-blue-500 bg-blue-500/5' : 'border-border text-muted-foreground'
              )}>
                {event.status}
              </span>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground/30 hover:text-primary" onClick={() => openEditDialog(event)}>
                  <Edit2 className="w-3.5 h-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground/30 hover:text-destructive" onClick={() => deleteEvent(event.id)}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <h3 className="font-headline text-xl mb-4 group-hover:text-primary transition-colors min-h-[56px] leading-tight">{event.name}</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center text-[10px] text-muted-foreground uppercase tracking-widest">
                    <Calendar className="w-3.5 h-3.5 mr-3 text-primary" /> {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <div className="flex items-center text-[10px] text-muted-foreground uppercase tracking-widest">
                    <Users className="w-3.5 h-3.5 mr-3 text-primary" /> {event.guests} Capacity
                  </div>
                  <div className="flex items-center text-[10px] text-muted-foreground uppercase tracking-widest">
                    <Tag className="w-3.5 h-3.5 mr-3 text-primary" /> {event.type}
                  </div>
                </div>
                
                {event.description && (
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-[11px] text-muted-foreground italic leading-relaxed line-clamp-2">
                      "{event.description}"
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-6 pt-6 border-t border-border flex justify-between items-center">
                 <Button variant="link" className="text-[9px] uppercase tracking-widest p-0 h-auto text-primary hover:text-foreground font-bold" onClick={() => openEditDialog(event)}>
                   View Details →
                 </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
