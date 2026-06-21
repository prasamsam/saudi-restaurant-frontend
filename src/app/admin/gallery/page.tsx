
"use client";

import React, { useState, useRef } from 'react';
import { 
  Plus, 
  Trash2, 
  Upload, 
  Grid, 
  List, 
  MoreVertical,
  ImageIcon,
  Edit2,
  X,
  RotateCcw,
  SlidersHorizontal,
  Crop as CropIcon,
  RotateCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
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
import { cn } from '@/lib/utils';
import ReactCrop, { centerCrop, makeAspectCrop, Crop, PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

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
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  // Editor State
  const [crop, setCrop] = useState<Crop>();
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState<number | undefined>(16 / 9);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        resetAdjustments();
      };
      reader.readAsDataURL(file);
    }
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (aspect) {
      const { width, height } = e.currentTarget;
      setCrop(centerCrop(
        makeAspectCrop(
          { unit: '%', width: 90 },
          aspect,
          width,
          height
        ),
        width,
        height
      ));
    }
  };

  const resetAdjustments = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setRotation(0);
    setAspect(16 / 9);
    setCrop(undefined);
  };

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
          <Dialog onOpenChange={(open) => !open && setPreviewImage(null)}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-6 rounded-none h-11 font-bold">
                <Plus className="w-4 h-4 mr-2" /> Upload Image
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border text-foreground rounded-none max-w-5xl overflow-y-auto max-h-[90vh]">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Upload Visual Asset</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-4">
                {/* Manual Editor Area */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="relative bg-accent/30 border-2 border-dashed border-border flex flex-col items-center justify-center group overflow-hidden min-h-[450px]">
                    {previewImage ? (
                      <div className="flex items-center justify-center w-full p-4 overflow-auto">
                        <ReactCrop
                          crop={crop}
                          onChange={(c) => setCrop(c)}
                          aspect={aspect}
                          className="max-h-[60vh]"
                        >
                          <img 
                            ref={imgRef}
                            src={previewImage} 
                            alt="Preview"
                            onLoad={onImageLoad}
                            style={{ 
                              filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                              transform: `rotate(${rotation}deg)`,
                              transition: 'transform 0.3s ease'
                            }}
                            className="max-w-full h-auto block"
                          />
                        </ReactCrop>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center py-20">
                        <Upload className="w-10 h-10 mb-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Drop Asset Here</p>
                        <input 
                          type="file" 
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={handleFileChange}
                        />
                      </div>
                    )}
                  </div>

                  {previewImage && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between px-4 py-3 bg-accent/20 border border-border">
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-3">
                             <CropIcon className="w-4 h-4 text-primary" />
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
                                <SelectTrigger className="w-32 h-8 text-[10px] uppercase tracking-widest rounded-none border-border">
                                  <SelectValue placeholder="Aspect Ratio" />
                                </SelectTrigger>
                                <SelectContent className="rounded-none border-border">
                                  <SelectItem value="1.7777777777777777" className="text-[10px] uppercase tracking-widest">16:9 Cinema</SelectItem>
                                  <SelectItem value="1" className="text-[10px] uppercase tracking-widest">1:1 Square</SelectItem>
                                  <SelectItem value="1.3333333333333333" className="text-[10px] uppercase tracking-widest">4:3 Photo</SelectItem>
                                  <SelectItem value="1.5" className="text-[10px] uppercase tracking-widest">3:2 Classic</SelectItem>
                                  <SelectItem value="free" className="text-[10px] uppercase tracking-widest">Free Style</SelectItem>
                                </SelectContent>
                             </Select>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={resetAdjustments} className="text-[9px] uppercase tracking-widest font-bold">
                          <RotateCcw className="w-3 h-3 mr-2" /> Reset
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Adjustments & Info */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-6 bg-accent/10 p-6 border border-border">
                    <div className="flex items-center space-x-2 mb-2 border-b border-border pb-3">
                       <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                       <span className="text-[9px] uppercase tracking-widest text-primary font-bold">Visual Refiner</span>
                    </div>
                    
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="uppercase text-[8px] tracking-widest text-muted-foreground flex items-center">
                            <RotateCw className="w-3 h-3 mr-2" /> Rotation
                          </Label>
                          <span className="text-[8px] font-bold text-primary">{rotation}°</span>
                        </div>
                        <Slider value={[rotation]} min={0} max={360} step={1} onValueChange={([v]) => setRotation(v)} />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="uppercase text-[8px] tracking-widest text-muted-foreground">Brightness</Label>
                          <span className="text-[8px] font-bold text-primary">{brightness}%</span>
                        </div>
                        <Slider value={[brightness]} min={50} max={150} step={1} onValueChange={([v]) => setBrightness(v)} />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="uppercase text-[8px] tracking-widest text-muted-foreground">Contrast</Label>
                          <span className="text-[8px] font-bold text-primary">{contrast}%</span>
                        </div>
                        <Slider value={[contrast]} min={50} max={150} step={1} onValueChange={([v]) => setContrast(v)} />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="uppercase text-[8px] tracking-widest text-muted-foreground">Saturation</Label>
                          <span className="text-[8px] font-bold text-primary">{saturation}%</span>
                        </div>
                        <Slider value={[saturation]} min={0} max={200} step={1} onValueChange={([v]) => setSaturation(v)} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Asset Title</Label>
                      <Input className="bg-background border-border rounded-none text-xs h-10" placeholder="e.g. Saffron Sea Bass Detail" />
                    </div>
                    <div className="space-y-2">
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Category Mapping</Label>
                      <Select defaultValue="Culinary">
                        <SelectTrigger className="w-full bg-background border-border rounded-none h-10 text-xs uppercase tracking-widest font-bold">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-border">
                          <SelectItem value="Culinary" className="text-[10px] uppercase tracking-widest">Culinary</SelectItem>
                          <SelectItem value="Interior" className="text-[10px] uppercase tracking-widest">Interior</SelectItem>
                          <SelectItem value="Lifestyle" className="text-[10px] uppercase tracking-widest">Lifestyle</SelectItem>
                          <SelectItem value="Event" className="text-[10px] uppercase tracking-widest">Event</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter className="pt-6 border-t border-border">
                <Button className="w-full bg-primary text-primary-foreground tracking-widest uppercase text-xs font-bold py-7 rounded-none">
                  Finalize & Sync Asset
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
              filter === cat ? "text-primary border-primary font-bold" : "text-muted-foreground border-transparent hover:text-foreground"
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
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-none bg-white/10 hover:bg-destructive transition-all text-white">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-headline text-base">{img.title}</h4>
                      <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">{img.category}</p>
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
                    <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">{img.category}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                     <Button variant="outline" size="sm" className="rounded-none text-[9px] uppercase tracking-widest border-border flex items-center font-bold h-9 px-4">
                       <Edit2 className="w-3 h-3 mr-2" /> Modify
                     </Button>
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
