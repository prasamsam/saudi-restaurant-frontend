"use client";

import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Upload, 
  Grid, 
  List, 
  MoreVertical,
  ImageIcon,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const mockGallery = [
  { id: 1, title: "Grand Ballroom", category: "Interior", url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400" },
  { id: 2, title: "Golden Lamb Shank", category: "Culinary", url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400" },
  { id: 3, title: "VIP Private Room", category: "Interior", url: "https://images.unsplash.com/photo-1550966841-3ee7adac16ef?auto=format&fit=crop&q=80&w=400" },
  { id: 4, title: "Sea Bass Special", category: "Culinary", url: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=400" },
  { id: 5, title: "Terrace Sunset", category: "Interior", url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=400" },
  { id: 6, title: "Truffle Dessert", category: "Culinary", url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400" },
];

export default function GalleryCMS() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState('All');

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="font-headline text-3xl mb-1">Gallery CMS</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Visual Assets Management</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex border border-border p-1">
             <Button 
                variant="ghost" 
                size="icon" 
                className={cn("w-9 h-9 rounded-none", view === 'grid' && "bg-accent")}
                onClick={() => setView('grid')}
              >
               <Grid className="w-4 h-4" />
             </Button>
             <Button 
                variant="ghost" 
                size="icon" 
                className={cn("w-9 h-9 rounded-none", view === 'list' && "bg-accent")}
                onClick={() => setView('list')}
              >
               <List className="w-4 h-4" />
             </Button>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-11">
                <Plus className="w-4 h-4 mr-2" /> Upload Image
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border text-foreground rounded-none max-w-md">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Upload Visual Asset</DialogTitle>
              </DialogHeader>
              <div className="py-8 space-y-6">
                <div className="border-2 border-dashed border-border p-12 text-center group hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 mx-auto mb-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Click or Drag to Upload</p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Image Title</Label>
                    <Input className="bg-background border-border rounded-none" placeholder="e.g. Saffron Sea Bass" />
                  </div>
                  <div className="space-y-2">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Category</Label>
                    <select className="w-full bg-background border border-border text-foreground h-10 px-3 rounded-none text-xs outline-none">
                      <option>Culinary</option>
                      <option>Interior</option>
                      <option>Lifestyle</option>
                      <option>Event</option>
                    </select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full bg-primary text-primary-foreground tracking-widest uppercase text-xs font-bold py-6 rounded-none">
                  Finalize Upload
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {['All', 'Culinary', 'Interior', 'Events'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "text-[9px] uppercase tracking-[0.3em] pb-1 border-b transition-all",
              filter === cat ? "text-primary border-primary" : "text-muted-foreground border-transparent hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={cn(
        "grid gap-6",
        view === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
      )}>
        {mockGallery.map((img) => (
          <Card key={img.id} className="bg-card border-border overflow-hidden rounded-none shadow-none group transition-all hover:border-primary/30">
            <CardContent className="p-0">
              {view === 'grid' ? (
                <div className="flex flex-col">
                  <div className="relative aspect-video overflow-hidden">
                    <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-none bg-white/10 hover:bg-primary transition-all text-white">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-none bg-white/10 hover:bg-destructive transition-all text-white">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-headline text-base">{img.title}</h4>
                      <p className="text-[9px] uppercase tracking-widest text-muted-foreground">{img.category}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground/30 hover:text-foreground">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center p-4 gap-6">
                  <div className="w-24 h-16 shrink-0 bg-accent overflow-hidden">
                    <img src={img.url} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-headline text-lg">{img.title}</h4>
                    <p className="text-[9px] uppercase tracking-widest text-muted-foreground">{img.category}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                     <Button variant="outline" size="sm" className="rounded-none text-[9px] uppercase tracking-widest border-border">Edit Info</Button>
                     <Button variant="ghost" size="icon" className="text-muted-foreground/30 hover:text-destructive">
                       <Trash2 className="w-4 h-4" />
                     </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
