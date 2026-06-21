
"use client";

import React, { useState, useRef } from 'react';
import { 
  Store, 
  Clock, 
  Bell, 
  ShieldCheck, 
  Globe,
  Save,
  Upload,
  ImageIcon,
  X,
  SlidersHorizontal,
  RotateCcw,
  Crop as CropIcon,
  RotateCw,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Share2,
  Plus,
  Trash2,
  Link as LinkIcon,
  Video,
  Camera,
  MessageCircle,
  Music2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import ReactCrop, { centerCrop, makeAspectCrop, Crop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

interface CustomSocial {
  id: string;
  platform: string;
  url: string;
  iconType: 'link' | 'video' | 'camera' | 'message' | 'music';
}

export default function SettingsPage() {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Manual Editor State
  const [crop, setCrop] = useState<Crop>();
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState<number | undefined>(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);

  // Dynamic Socials State
  const [customSocials, setCustomSocials] = useState<CustomSocial[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
        resetVisuals();
      };
      reader.readAsDataURL(file);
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

  const resetVisuals = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setRotation(0);
    setAspect(1);
    setCrop(undefined);
  };

  const addCustomSocial = () => {
    setCustomSocials([...customSocials, { 
      id: Math.random().toString(), 
      platform: '', 
      url: '', 
      iconType: 'link' 
    }]);
  };

  const removeCustomSocial = (id: string) => {
    setCustomSocials(customSocials.filter(s => s.id !== id));
  };

  const updateCustomSocial = (id: string, field: keyof CustomSocial, value: string) => {
    setCustomSocials(customSocials.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const getIconForType = (type: CustomSocial['iconType']) => {
    switch (type) {
      case 'video': return <Video className="w-3.5 h-3.5 mr-2 text-primary" />;
      case 'camera': return <Camera className="w-3.5 h-3.5 mr-2 text-primary" />;
      case 'message': return <MessageCircle className="w-3.5 h-3.5 mr-2 text-primary" />;
      case 'music': return <Music2 className="w-3.5 h-3.5 mr-2 text-primary" />;
      default: return <LinkIcon className="w-3.5 h-3.5 mr-2 text-primary" />;
    }
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-20">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="font-headline text-4xl mb-2">System Settings</h1>
          <p className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase">Enterprise Configuration</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all text-xs tracking-widest uppercase px-8 rounded-none h-12 font-bold">
          <Save className="w-4 h-4 mr-2" /> Save All Changes
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-12">
        {/* Brand Identity & Logo */}
        <Card className="bg-card border-border rounded-none shadow-none">
          <CardHeader className="p-8 border-b border-border">
            <div className="flex items-center space-x-4 mb-2">
              <ImageIcon className="w-5 h-5 text-primary" />
              <CardTitle className="font-headline text-2xl">Brand Identity</CardTitle>
            </div>
            <CardDescription className="text-[10px] uppercase tracking-widest">Visual assets for your establishment</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-start gap-12">
              <div className="space-y-6 w-full lg:w-80">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Official Logo</Label>
                <div className="w-full bg-accent/30 border border-dashed border-border flex flex-col items-center justify-center relative group overflow-hidden min-h-[300px]">
                  {logoPreview ? (
                    <div className="flex flex-col items-center w-full p-4">
                      <div className="relative w-full overflow-auto bg-white/5 p-2">
                        <ReactCrop
                          crop={crop}
                          onChange={(c) => setCrop(c)}
                          aspect={aspect}
                        >
                          <img 
                            ref={imgRef}
                            src={logoPreview} 
                            alt="Logo Preview"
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
                      <div className="mt-4 flex space-x-2">
                        <div className="relative">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="rounded-none h-8 text-[8px] uppercase tracking-widest border-primary/20 text-primary"
                          >
                            <Upload className="w-3 h-3 mr-2" /> Replace Asset
                            <input 
                              type="file" 
                              className="absolute inset-0 opacity-0 cursor-pointer" 
                              onChange={handleFileChange}
                            />
                          </Button>
                        </div>
                        <Button 
                          variant="destructive" 
                          size="sm" 
                          className="rounded-none h-8 text-[8px] uppercase tracking-widest"
                          onClick={() => setLogoPreview(null)}
                        >
                          <X className="w-3 h-3 mr-2" /> Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-10">
                      <Upload className="w-8 h-8 text-muted-foreground mb-4" />
                      <p className="text-[8px] uppercase tracking-widest text-muted-foreground text-center px-4">Upload Official Logo</p>
                      <input 
                        type="file" 
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                        onChange={handleFileChange}
                      />
                    </div>
                  )}
                </div>

                {logoPreview && (
                  <div className="p-5 bg-accent/5 border border-border space-y-5">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <div className="flex items-center space-x-2">
                        <SlidersHorizontal className="w-3 h-3 text-primary" />
                        <span className="text-[8px] uppercase tracking-widest text-primary font-bold">Visual Refiner</span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={resetVisuals} className="h-5 text-[7px] uppercase font-bold">Reset</Button>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                         <div className="flex items-center text-[7px] uppercase tracking-widest text-muted-foreground mb-1">
                            <CropIcon className="w-2.5 h-2.5 mr-2" /> Format
                         </div>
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
                           <SelectTrigger className="w-full h-8 text-[9px] uppercase tracking-widest rounded-none border-border">
                              <SelectValue placeholder="Format" />
                           </SelectTrigger>
                           <SelectContent className="rounded-none border-border">
                              <SelectItem value="1" className="text-[9px] uppercase tracking-widest">1:1 Square</SelectItem>
                              <SelectItem value="1.3333333333333333" className="text-[9px] uppercase tracking-widest">4:3 Pro</SelectItem>
                              <SelectItem value="1.7777777777777777" className="text-[9px] uppercase tracking-widest">16:9 Cinema</SelectItem>
                              <SelectItem value="free" className="text-[9px] uppercase tracking-widest">Free Style</SelectItem>
                           </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[7px] uppercase tracking-widest text-muted-foreground">
                            <span className="flex items-center"><RotateCw className="w-2.5 h-2.5 mr-1" /> Rotation</span>
                            <span className="text-primary font-bold">{rotation}°</span>
                          </div>
                          <Slider value={[rotation]} min={0} max={360} step={1} onValueChange={([v]) => setRotation(v)} />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <div className="flex justify-between text-[7px] uppercase tracking-widest text-muted-foreground">
                              <span>Brightness</span>
                              <span className="text-primary font-bold">{brightness}%</span>
                            </div>
                            <Slider value={[brightness]} min={50} max={150} step={1} onValueChange={([v]) => setBrightness(v)} />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-[7px] uppercase tracking-widest text-muted-foreground">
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
              
              <div className="flex-1 w-full space-y-6 pt-4">
                <div className="space-y-3">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Company Legal Name</Label>
                  <Input className="bg-background border-border rounded-none h-12" defaultValue="Majesty Bistro Group L.L.C" />
                </div>
                <div className="space-y-3">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Tax Registration Number (TRN)</Label>
                  <Input className="bg-background border-border rounded-none h-12" defaultValue="123-4567-890-SA" />
                </div>
                <div className="space-y-3">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Business Registration Code</Label>
                  <Input className="bg-background border-border rounded-none h-12" placeholder="e.g. CR-1010-998877" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Social Media Presence */}
        <Card className="bg-card border-border rounded-none shadow-none">
          <CardHeader className="p-8 border-b border-border flex flex-row items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-4">
                <Share2 className="w-5 h-5 text-primary" />
                <CardTitle className="font-headline text-2xl">Social Media Presence</CardTitle>
              </div>
              <CardDescription className="text-[10px] uppercase tracking-widest">Manage your establishment's digital footprint</CardDescription>
            </div>
            <Button 
              variant="outline" 
              onClick={addCustomSocial}
              className="border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground text-[9px] uppercase tracking-widest h-9 rounded-none font-bold"
            >
              <Plus className="w-3 h-3 mr-2" /> Add Platform
            </Button>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Primary Socials */}
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold flex items-center">
                  <Instagram className="w-3.5 h-3.5 mr-2 text-primary" /> Instagram
                </Label>
                <Input className="bg-background border-border rounded-none h-12 text-xs" defaultValue="https://instagram.com/majestybistro" />
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold flex items-center">
                  <Twitter className="w-3.5 h-3.5 mr-2 text-primary" /> X / Twitter
                </Label>
                <Input className="bg-background border-border rounded-none h-12 text-xs" defaultValue="https://x.com/majestybistro" />
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold flex items-center">
                  <Facebook className="w-3.5 h-3.5 mr-2 text-primary" /> Facebook
                </Label>
                <Input className="bg-background border-border rounded-none h-12 text-xs" defaultValue="https://facebook.com/majestybistro" />
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold flex items-center">
                  <Linkedin className="w-3.5 h-3.5 mr-2 text-primary" /> LinkedIn
                </Label>
                <Input className="bg-background border-border rounded-none h-12 text-xs" placeholder="https://linkedin.com/company/..." />
              </div>

              {/* Custom Socials */}
              {customSocials.map((social) => (
                <div key={social.id} className="space-y-4 p-5 bg-accent/5 border border-border group relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      {getIconForType(social.iconType)}
                      <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">
                        {social.platform || "New Channel"}
                      </Label>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => removeCustomSocial(social.id)}
                      className="w-6 h-6 text-muted-foreground/30 hover:text-destructive"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground/50">Platform Name</Label>
                      <Input 
                        placeholder="e.g. TikTok" 
                        value={social.platform}
                        onChange={(e) => updateCustomSocial(social.id, 'platform', e.target.value)}
                        className="bg-background border-border rounded-none h-10 text-[10px] uppercase tracking-widest"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground/50">Channel Category</Label>
                      <Select 
                        value={social.iconType} 
                        onValueChange={(val) => updateCustomSocial(social.id, 'iconType', val)}
                      >
                        <SelectTrigger className="bg-background border-border rounded-none h-10 text-[10px] uppercase tracking-widest">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-border">
                          <SelectItem value="link" className="text-[9px] uppercase tracking-widest">General Link</SelectItem>
                          <SelectItem value="video" className="text-[9px] uppercase tracking-widest">Video / Reels</SelectItem>
                          <SelectItem value="camera" className="text-[9px] uppercase tracking-widest">Photo / Visual</SelectItem>
                          <SelectItem value="message" className="text-[9px] uppercase tracking-widest">Messaging</SelectItem>
                          <SelectItem value="music" className="text-[9px] uppercase tracking-widest">Audio / Beats</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[8px] uppercase tracking-[0.2em] text-muted-foreground/50">Digital Address (URL)</Label>
                    <Input 
                      placeholder="https://..." 
                      value={social.url}
                      onChange={(e) => updateCustomSocial(social.id, 'url', e.target.value)}
                      className="bg-background border-border rounded-none h-10 text-[10px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Restaurant Profile */}
        <Card className="bg-card border-border rounded-none shadow-none">
          <CardHeader className="p-8 border-b border-border">
            <div className="flex items-center space-x-4 mb-2">
              <Store className="w-5 h-5 text-primary" />
              <CardTitle className="font-headline text-2xl">Establishment Details</CardTitle>
            </div>
            <CardDescription className="text-[10px] uppercase tracking-widest">Publicly visible contact information</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Display Name</Label>
                <Input className="bg-background border-border rounded-none h-12" defaultValue="Majesty Bistro" />
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Concierge Email</Label>
                <Input className="bg-background border-border rounded-none h-12" defaultValue="concierge@majestybistro.com" />
              </div>
            </div>
            <div className="space-y-3">
              <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Headquarters Address</Label>
              <Textarea className="bg-background border-border rounded-none min-h-[100px] leading-relaxed" defaultValue="King Fahd Road, Al-Sahafa District, Riyadh, Saudi Arabia" />
            </div>
          </CardContent>
        </Card>

        {/* Operational Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-card border-border rounded-none shadow-none">
            <CardHeader className="p-8 border-b border-border">
              <div className="flex items-center space-x-4 mb-2">
                <Clock className="w-5 h-5 text-primary" />
                <CardTitle className="font-headline text-2xl">Service Hours</CardTitle>
              </div>
              <CardDescription className="text-[10px] uppercase tracking-widest">Global operation timeline</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center justify-between py-2 border-b border-border/50">
                <span className="text-xs font-bold uppercase tracking-widest">Sunday — Thursday</span>
                <span className="text-xs gold-text font-bold">12:00 PM — 11:30 PM</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border/50">
                <span className="text-xs font-bold uppercase tracking-widest">Friday (Brunch)</span>
                <span className="text-xs gold-text font-bold">01:00 PM — 04:00 PM</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border/50">
                <span className="text-xs font-bold uppercase tracking-widest">Friday (Dinner)</span>
                <span className="text-xs gold-text font-bold">06:00 PM — 12:00 AM</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-xs font-bold uppercase tracking-widest">Saturday</span>
                <span className="text-xs gold-text font-bold">12:00 PM — 11:30 PM</span>
              </div>
              <Button variant="outline" className="w-full mt-4 border-border text-[9px] tracking-widest uppercase h-12 rounded-none hover:bg-accent font-bold">
                Edit Seasonal Hours
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border rounded-none shadow-none">
            <CardHeader className="p-8 border-b border-border">
              <div className="flex items-center space-x-4 mb-2">
                <Bell className="w-5 h-5 text-primary" />
                <CardTitle className="font-headline text-2xl">Notifications</CardTitle>
              </div>
              <CardDescription className="text-[10px] uppercase tracking-widest">System and guest alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1">Reservation Alerts</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Notify staff on new bookings</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-border/50" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1">Stock Level Warnings</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Alert when ingredients are low</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-border/50" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1">Marketing Digest</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Weekly guest growth reports</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Regional & System */}
        <Card className="bg-card border-border rounded-none shadow-none">
          <CardHeader className="p-8 border-b border-border">
            <div className="flex items-center space-x-4 mb-2">
              <Globe className="w-5 h-5 text-primary" />
              <CardTitle className="font-headline text-2xl">Localization & System</CardTitle>
            </div>
            <CardDescription className="text-[10px] uppercase tracking-widest">Regional and technical preferences</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Primary Currency</Label>
                <Select defaultValue="SAR">
                  <SelectTrigger className="w-full bg-background border-border rounded-none h-12 text-xs outline-none font-bold tracking-widest uppercase">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-border">
                    <SelectItem value="SAR" className="text-[10px] uppercase tracking-widest">SAR (Saudi Riyal)</SelectItem>
                    <SelectItem value="USD" className="text-[10px] uppercase tracking-widest">USD (US Dollar)</SelectItem>
                    <SelectItem value="AED" className="text-[10px] uppercase tracking-widest">AED (UAE Dirham)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Timezone</Label>
                <Select defaultValue="Riyadh">
                  <SelectTrigger className="w-full bg-background border-border rounded-none h-12 text-xs outline-none font-bold tracking-widest uppercase">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-border">
                    <SelectItem value="Riyadh" className="text-[10px] uppercase tracking-widest">(GMT+03:00) Riyadh</SelectItem>
                    <SelectItem value="Dubai" className="text-[10px] uppercase tracking-widest">(GMT+04:00) Dubai</SelectItem>
                    <SelectItem value="UTC" className="text-[10px] uppercase tracking-widest">(GMT+00:00) UTC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">System Language</Label>
                <Select defaultValue="EN">
                  <SelectTrigger className="w-full bg-background border-border rounded-none h-12 text-xs outline-none font-bold tracking-widest uppercase">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-border">
                    <SelectItem value="EN" className="text-[10px] uppercase tracking-widest">English (Executive)</SelectItem>
                    <SelectItem value="AR" className="text-[10px] uppercase tracking-widest">Arabic (Modern Standard)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Section */}
        <Card className="bg-destructive/5 border-destructive/20 rounded-none shadow-none border">
          <CardHeader className="p-8 border-b border-destructive/10">
            <div className="flex items-center space-x-4 mb-2">
              <ShieldCheck className="w-5 h-5 text-destructive" />
              <CardTitle className="font-headline text-2xl text-destructive">Security & Maintenance</CardTitle>
            </div>
            <CardDescription className="text-[10px] uppercase tracking-widest text-destructive/60">Advanced administrative controls</CardDescription>
          </CardHeader>
          <CardContent className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-1">Clear Application Cache</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Refreshes all static menu and visual assets</p>
            </div>
            <Button variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all text-[9px] tracking-widest uppercase h-12 px-8 rounded-none font-bold">
              Execute Cache Purge
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
