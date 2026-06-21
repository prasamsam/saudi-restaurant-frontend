
"use client";

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Sparkles,
  Loader2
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
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { generateCulinaryDescription } from '@/ai/flows/culinary-description-generator';

const mockMenu = [
  { id: 1, name: "Golden Lamb Shank", category: "Mains", price: "SAR 340", status: "Active" },
  { id: 2, name: "Saffron Sea Bass", category: "Mains", price: "SAR 280", status: "Active" },
  { id: 3, name: "Desert Oasis Truffle", category: "Dessert", price: "SAR 120", status: "Active" },
  { id: 4, name: "Royal Mezze Platter", category: "Appetizers", price: "SAR 180", status: "Draft" },
];

export default function MenuManagement() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");

  const handleAiGenerate = async () => {
    if (!keywords) return;
    setIsGenerating(true);
    try {
      const result = await generateCulinaryDescription({ keywords });
      setDescription(result.description);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl mb-1">Menu Management</h1>
          <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase">Manage your culinary catalog</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-background hover:bg-white transition-all text-xs tracking-widest uppercase px-6">
              <Plus className="w-4 h-4 mr-2" /> Add New Dish
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-white/10 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Add New Menu Item</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-6 py-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-white/40">Item Name</Label>
                  <Input className="bg-white/5 border-white/10" placeholder="e.g. Spiced Lobster" />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-white/40">Category</Label>
                  <select className="w-full bg-white/5 border border-white/10 text-white h-10 px-3 rounded-md text-sm outline-none">
                    <option className="bg-card">Appetizers</option>
                    <option className="bg-card">Mains</option>
                    <option className="bg-card">Desserts</option>
                    <option className="bg-card">Beverages</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-white/40">Price (SAR)</Label>
                  <Input className="bg-white/5 border-white/10" type="number" placeholder="250" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="uppercase text-[9px] tracking-widest text-white/40">Description</Label>
                    <Button 
                      variant="ghost" 
                      className="h-auto p-0 text-[9px] text-primary hover:text-white transition-colors"
                      onClick={handleAiGenerate}
                      disabled={isGenerating || !keywords}
                    >
                      {isGenerating ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <Sparkles className="w-3 h-3 mr-1" />}
                      AI GENERATE
                    </Button>
                  </div>
                  <Textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-white/5 border-white/10 min-h-[120px] text-xs leading-relaxed" 
                    placeholder="Describe the masterpiece..." 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-white/40">AI Keywords (Comma separated)</Label>
                  <Input 
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    className="bg-white/5 border-white/10 text-xs" 
                    placeholder="lobster, saffron, butter, luxury" 
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button className="w-full bg-primary text-background tracking-widest uppercase text-xs font-bold py-6">
                Save Item
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border border-white/5 rounded-lg overflow-hidden">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5">
              <TableHead className="text-[10px] uppercase tracking-widest text-white/40 pl-8">Item Name</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-white/40">Category</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-white/40">Price</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-white/40">Status</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-white/40 text-right pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMenu.map((item) => (
              <TableRow key={item.id} className="border-white/5 group hover:bg-white/[0.02] transition-colors">
                <TableCell className="font-headline text-sm pl-8">{item.name}</TableCell>
                <TableCell className="text-xs text-white/60 tracking-widest uppercase">{item.category}</TableCell>
                <TableCell className="text-xs font-bold gold-text">{item.price}</TableCell>
                <TableCell>
                  <span className={cn(
                    "text-[9px] uppercase tracking-[0.2em] px-2 py-1 rounded-full border",
                    item.status === 'Active' ? 'border-primary/20 text-primary bg-primary/5' : 'border-white/10 text-white/40 bg-white/5'
                  )}>
                    {item.status}
                  </span>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-white/20 hover:text-white transition-colors">
                      <Edit className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-white/20 hover:text-destructive transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
