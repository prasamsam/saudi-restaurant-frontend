
"use client";

import React, { useState, useRef } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Sparkles,
  Loader2,
  Upload,
  Edit2,
  X,
  SlidersHorizontal,
  RotateCcw,
  Crop as CropIcon,
  RotateCw,
  Settings2,
  Tag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { generateCulinaryDescription } from '@/ai/flows/culinary-description-generator';
import { cn } from '@/lib/utils';
import ReactCrop, { centerCrop, makeAspectCrop, Crop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

const initialMenu = [
  { id: 1, name: "Golden Lamb Shank", category: "Mains", price: "SAR 340", status: "Active", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=200" },
  { id: 2, name: "Saffron Sea Bass", category: "Mains", price: "SAR 280", status: "Active", image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=200" },
  { id: 3, name: "Desert Oasis Truffle", category: "Dessert", price: "SAR 120", status: "Active", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=200" },
  { id: 4, name: "Royal Mezze Platter", category: "Appetizers", price: "SAR 180", status: "Draft", image: null },
];

const initialCategories = ["Appetizers", "Mains", "Desserts", "Beverages"];

export default function MenuManagement() {
  const [menu, setMenu] = useState(initialMenu);
  const [categories, setCategories] = useState(initialCategories);
  const [newCategory, setNewCategory] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  // Visual Editor State
  const [crop, setCrop] = useState<Crop>();
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState<number | undefined>(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const imgRef = useRef<HTMLImageElement>(null);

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

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (aspect) {
      const { width, height } = e.currentTarget;
      setCrop(centerCrop(
        makeAspectCrop({ unit: '%', width: 90 }, aspect, width, height),
        width,
        height
      ));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        resetVisuals();
      };
      reader.readAsDataURL(file);
    }
  };

  const resetVisuals = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setRotation(0);
    setAspect(1);
    setCrop(undefined);
  };

  const addCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setNewCategory("");
    }
  };

  const removeCategory = (cat: string) => {
    setCategories(categories.filter(c => c !== cat));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-3xl mb-1">Menu Management</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase">Manage your culinary catalog</p>
        </div>
        <div className="flex items-center space-x-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-border text-[10px] tracking-widest uppercase px-6 rounded-none h-12 font-bold">
                <Settings2 className="w-4 h-4 mr-2" /> Manage Categories
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border rounded-none max-w-md">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Menu Categories</DialogTitle>
              </DialogHeader>
              <div className="py-6 space-y-6">
                <div className="flex space-x-2">
                  <Input 
                    value={newCategory} 
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="New category name..." 
                    className="bg-background border-border rounded-none text-xs"
                  />
                  <Button onClick={addCategory} className="bg-primary text-primary-foreground rounded-none px-4">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2">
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

          <Dialog onOpenChange={(open) => !open && setPreviewImage(null)}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-12 font-bold">
                <Plus className="w-4 h-4 mr-2" /> Add New Dish
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border text-foreground max-w-6xl rounded-none overflow-y-auto max-h-[90vh]">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Add New Menu Item</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-6">
                {/* Visual Presentation Area */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-4">
                    <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Dish Presentation</Label>
                    <div className="relative bg-accent/30 border border-dashed border-border flex flex-col items-center justify-center group overflow-hidden min-h-[400px]">
                       {previewImage ? (
                         <div className="flex items-center justify-center w-full p-2">
                            <ReactCrop
                              crop={crop}
                              onChange={(c) => setCrop(c)}
                              aspect={aspect}
                            >
                              <img 
                                ref={imgRef}
                                src={previewImage} 
                                alt="Dish Preview"
                                onLoad={onImageLoad}
                                style={{ 
                                  filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                                  transform: `rotate(${rotation}deg)`,
                                  transition: 'transform 0.3s ease'
                                }}
                                className="max-w-full h-auto"
                              />
                            </ReactCrop>
                         </div>
                       ) : (
                         <div className="flex flex-col items-center py-20">
                            <Upload className="w-8 h-8 text-muted-foreground mb-3 group-hover:text-primary transition-colors" />
                            <p className="text-[9px] uppercase tracking-widest text-muted-foreground text-center px-4">Upload Professional Shot</p>
                            <input 
                              type="file" 
                              className="absolute inset-0 opacity-0 cursor-pointer" 
                              onChange={handleFileChange}
                            />
                         </div>
                       )}
                    </div>
                  </div>

                  {previewImage && (
                    <div className="p-5 bg-accent/10 border border-border space-y-6">
                      <div className="flex items-center justify-between border-b border-border pb-3">
                        <div className="flex items-center space-x-2">
                          <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                          <span className="text-[9px] uppercase tracking-widest text-primary font-bold">Visual Refiner</span>
                        </div>
                        <Button variant="ghost" size="sm" onClick={resetVisuals} className="h-6 text-[8px] uppercase font-bold">
                          <RotateCcw className="w-3 h-3 mr-1" /> Reset
                        </Button>
                      </div>

                      <div className="space-y-5">
                        <div className="space-y-2">
                          <Label className="text-[8px] uppercase tracking-widest text-muted-foreground font-bold flex items-center">
                             <CropIcon className="w-3 h-3 mr-2" /> Format Selection
                          </Label>
                          <Select value={aspect?.toString() || "free"} onValueChange={(val) => {
                            const newAspect = val === "free" ? undefined : parseFloat(val);
                            setAspect(newAspect);
                            if (imgRef.current && newAspect) {
                              const { width, height } = imgRef.current;
                              setCrop(centerCrop(
                                makeAspectCrop({ unit: '%', width: 90 }, newAspect, width, height),
                                width,
                                height
                              ));
                            } else {
                              setCrop(undefined);
                            }
                          }}>
                             <SelectTrigger className="w-full h-9 text-[10px] uppercase tracking-widest rounded-none border-border">
                                <SelectValue placeholder="Select Ratio" />
                             </SelectTrigger>
                             <SelectContent className="rounded-none border-border">
                                <SelectItem value="1" className="text-[10px] uppercase tracking-widest">1:1 Square</SelectItem>
                                <SelectItem value="1.3333333333333333" className="text-[10px] uppercase tracking-widest">4:3 Photo</SelectItem>
                                <SelectItem value="1.7777777777777777" className="text-[10px] uppercase tracking-widest">16:9 Banner</SelectItem>
                                <SelectItem value="free" className="text-[10px] uppercase tracking-widest">Free Style</SelectItem>
                             </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between text-[8px] uppercase tracking-widest text-muted-foreground">
                              <span className="flex items-center"><RotateCw className="w-2.5 h-2.5 mr-1" /> Rotation</span>
                              <span className="text-primary font-bold">{rotation}°</span>
                            </div>
                            <Slider value={[rotation]} min={0} max={360} step={1} onValueChange={([v]) => setRotation(v)} />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <div className="flex justify-between text-[8px] uppercase tracking-widest text-muted-foreground">
                                <span>Brightness</span>
                                <span className="text-primary font-bold">{brightness}%</span>
                              </div>
                              <Slider value={[brightness]} min={50} max={150} step={1} onValueChange={([v]) => setBrightness(v)} />
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-[8px] uppercase tracking-widest text-muted-foreground">
                                <span>Contrast</span>
                                <span className="text-primary font-bold">{contrast}%</span>
                              </div>
                              <Slider value={[contrast]} min={50} max={150} step={1} onValueChange={([v]) => setContrast(v)} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Basic Details & AI Description */}
                <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Item Name</Label>
                      <Input className="bg-background border-border rounded-none h-11" placeholder="e.g. Spiced Lobster" />
                    </div>
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Category</Label>
                      <Select defaultValue={categories[0]}>
                        <SelectTrigger className="w-full bg-background border-border rounded-none h-11 text-xs outline-none font-bold tracking-widest uppercase">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-border">
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat.toLowerCase()} className="text-[10px] uppercase tracking-widest">{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Price (SAR)</Label>
                      <Input className="bg-background border-border rounded-none h-12 text-lg font-headline font-bold gold-text" type="number" placeholder="250" />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Description</Label>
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
                        className="bg-background border-border rounded-none min-h-[160px] text-xs leading-relaxed" 
                        placeholder="Describe the masterpiece..." 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">AI Keywords</Label>
                      <Input 
                        value={keywords}
                        onChange={(e) => setKeywords(e.target.value)}
                        className="bg-background border-border rounded-none text-xs h-11" 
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
            {menu.map((item) => (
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
