
"use client";

import React, { useState } from 'react';
import { 
  Plus, 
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
import { cn } from '@/lib/utils';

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
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Manage your culinary catalog</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-12">
              <Plus className="w-4 h-4 mr-2" /> Add New Dish
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border text-foreground max-w-2xl rounded-none">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Add New Menu Item</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-6 py-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Item Name</Label>
                  <Input className="bg-background border-border rounded-none" placeholder="e.g. Spiced Lobster" />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Category</Label>
                  <select className="w-full bg-background border border-border text-foreground h-10 px-3 rounded-none text-sm outline-none">
                    <option value="appetizers">Appetizers</option>
                    <option value="mains">Mains</option>
                    <option value="desserts">Desserts</option>
                    <option value="beverages">Beverages</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Price (SAR)</Label>
                  <Input className="bg-background border-border rounded-none" type="number" placeholder="250" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Description</Label>
                    <Button 
                      variant="ghost" 
                      className="h-auto p-0 text-[9px] text-primary hover:text-foreground transition-colors"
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
                    className="bg-background border-border rounded-none min-h-[120px] text-xs leading-relaxed" 
                    placeholder="Describe the masterpiece..." 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">AI Keywords (Comma separated)</Label>
                  <Input 
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    className="bg-background border-border rounded-none text-xs" 
                    placeholder="lobster, saffron, butter, luxury" 
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button className="w-full bg-primary text-primary-foreground tracking-widest uppercase text-xs font-bold py-6 rounded-none">
                Save Item
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border border-border rounded-none overflow-hidden shadow-none">
        <Table>
          <TableHeader className="bg-accent/50">
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground pl-8">Item Name</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Category</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Price</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Status</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground text-right pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMenu.map((item) => (
              <TableRow key={item.id} className="border-border group hover:bg-accent/30 transition-colors">
                <TableCell className="font-headline text-sm pl-8">{item.name}</TableCell>
                <TableCell className="text-xs text-muted-foreground tracking-widest uppercase">{item.category}</TableCell>
                <TableCell className="text-xs font-bold gold-text">{item.price}</TableCell>
                <TableCell>
                  <span className={cn(
                    "text-[9px] uppercase tracking-[0.2em] px-2 py-1 border rounded-none",
                    item.status === 'Active' ? 'border-primary/20 text-primary bg-primary/5' : 'border-border text-muted-foreground bg-accent'
                  )}>
                    {item.status}
                  </span>
                </TableCell>
                <TableCell className="text-right pr-8">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground/30 hover:text-primary transition-colors">
                      <Edit className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground/30 hover:text-destructive transition-colors">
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
