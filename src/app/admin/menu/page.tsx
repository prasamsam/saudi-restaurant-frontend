"use client";

import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Sparkles,
  Loader2,
  Upload,
  Edit2,
  X,
  Wand2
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
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { generateCulinaryDescription } from '@/ai/flows/culinary-description-generator';
import { editImage } from '@/ai/flows/image-editor-flow';
import { cn } from '@/lib/utils';

const mockMenu = [
  { id: 1, name: "Golden Lamb Shank", category: "Mains", price: "SAR 340", status: "Active", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=200" },
  { id: 2, name: "Saffron Sea Bass", category: "Mains", price: "SAR 280", status: "Active", image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=200" },
  { id: 3, name: "Desert Oasis Truffle", category: "Dessert", price: "SAR 120", status: "Active", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=200" },
  { id: 4, name: "Royal Mezze Platter", category: "Appetizers", price: "SAR 180", status: "Draft", image: null },
];

export default function MenuManagement() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [aiInstruction, setAiInstruction] = useState("");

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

  const handleAiImageEdit = async () => {
    if (!previewImage || !aiInstruction) return;
    setIsEditingImage(true);
    try {
      const result = await editImage({ 
        imageUri: previewImage, 
        instruction: aiInstruction 
      });
      setPreviewImage(result.editedImageUri);
      setAiInstruction("");
    } catch (error) {
      console.error("AI Image Edit failed", error);
    } finally {
      setIsEditingImage(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl mb-1">Menu Management</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Manage your culinary catalog</p>
        </div>
        <Dialog onOpenChange={(open) => !open && setPreviewImage(null)}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-12">
              <Plus className="w-4 h-4 mr-2" /> Add New Dish
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border text-foreground max-w-5xl rounded-none">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Add New Menu Item</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-6">
              {/* Image Upload & AI Lab */}
              <div className="lg:col-span-4 space-y-6">
                <div className="space-y-4">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Dish Presentation</Label>
                  <div className="relative aspect-square bg-accent/30 border border-dashed border-border flex flex-col items-center justify-center group overflow-hidden">
                     {previewImage ? (
                       <>
                         <img src={previewImage} alt="Dish Preview" className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                            <Button variant="ghost" className="text-white text-[10px] uppercase tracking-widest font-bold flex items-center">
                              <Edit2 className="w-3.5 h-3.5 mr-2" /> Replace Asset
                            </Button>
                            <input 
                              type="file" 
                              className="absolute inset-0 opacity-0 cursor-pointer" 
                              onChange={handleFileChange}
                            />
                            <Button 
                              variant="destructive" 
                              size="icon" 
                              className="w-8 h-8 rounded-none"
                              onClick={() => setPreviewImage(null)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                         </div>
                       </>
                     ) : (
                       <>
                          <Upload className="w-8 h-8 text-muted-foreground mb-3 group-hover:text-primary transition-colors" />
                          <p className="text-[9px] uppercase tracking-widest text-muted-foreground text-center px-4">Upload Professional Shot</p>
                          <input 
                            type="file" 
                            className="absolute inset-0 opacity-0 cursor-pointer" 
                            onChange={handleFileChange}
                          />
                       </>
                     )}
                  </div>
                </div>

                {/* AI Image Lab */}
                {previewImage && (
                  <div className="p-5 bg-primary/5 border border-primary/20 space-y-4">
                    <div className="flex items-center space-x-2">
                      <Wand2 className="w-3.5 h-3.5 text-primary" />
                      <span className="text-[9px] uppercase tracking-widest text-primary font-bold">AI Image Lab</span>
                    </div>
                    <div className="space-y-2">
                      <Input 
                        value={aiInstruction}
                        onChange={(e) => setAiInstruction(e.target.value)}
                        placeholder="e.g. 'Add gold leaf highlights'"
                        className="h-9 text-[10px] bg-background border-border rounded-none"
                      />
                      <Button 
                        disabled={isEditingImage || !aiInstruction}
                        onClick={handleAiImageEdit}
                        className="w-full h-8 text-[9px] uppercase tracking-widest rounded-none bg-primary text-primary-foreground font-bold"
                      >
                        {isEditingImage ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : <Sparkles className="w-3 h-3 mr-2" />}
                        Apply AI Refinement
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Basic Details & AI Description */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Item Name</Label>
                    <Input className="bg-background border-border rounded-none" placeholder="e.g. Spiced Lobster" />
                  </div>
                  <div className="space-y-2">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Category</Label>
                    <select className="w-full bg-background border border-border text-foreground h-10 px-3 rounded-none text-sm outline-none font-bold tracking-widest">
                      <option value="appetizers">Appetizers</option>
                      <option value="mains">Mains</option>
                      <option value="desserts">Desserts</option>
                      <option value="beverages">Beverages</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Price (SAR)</Label>
                    <Input className="bg-background border-border rounded-none h-12 text-lg font-headline font-bold gold-text" type="number" placeholder="250" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">Description</Label>
                      <Button 
                        variant="ghost" 
                        className="h-auto p-0 text-[9px] text-primary hover:text-foreground transition-colors font-bold tracking-widest"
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
                      className="bg-background border-border rounded-none min-h-[140px] text-xs leading-relaxed" 
                      placeholder="Describe the masterpiece..." 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground">AI Keywords (comma separated)</Label>
                    <Input 
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      className="bg-background border-border rounded-none text-xs" 
                      placeholder="lobster, saffron, butter, luxury" 
                    />
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="border-t border-border pt-6">
              <Button className="w-full bg-primary text-primary-foreground tracking-widest uppercase text-xs font-bold py-7 rounded-none">
                Add to Menu Collection
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border border-border rounded-none overflow-hidden shadow-none">
        <Table>
          <TableHeader className="bg-accent/50">
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground pl-8">Presentation</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Dish Name</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Category</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Price</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">Status</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground text-right pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMenu.map((item) => (
              <TableRow key={item.id} className="border-border group hover:bg-accent/30 transition-colors">
                <TableCell className="pl-8 py-4">
                  <div className="w-16 h-12 bg-accent/50 overflow-hidden relative group/img">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                        <Edit2 className="w-5 h-5" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                      <Edit2 className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-headline text-lg">{item.name}</TableCell>
                <TableCell className="text-xs text-muted-foreground tracking-widest uppercase font-bold">{item.category}</TableCell>
                <TableCell className="text-sm font-bold gold-text">{item.price}</TableCell>
                <TableCell>
                  <span className={cn(
                    "text-[8px] uppercase tracking-[0.2em] px-3 py-1 border rounded-none font-bold",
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
