"use client";

import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Store, 
  Clock, 
  Bell, 
  ShieldCheck, 
  Globe,
  Save,
  Upload,
  Edit2,
  Image as ImageIcon,
  Wand2,
  Sparkles,
  Loader2,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { editImage } from '@/ai/flows/image-editor-flow';

export default function SettingsPage() {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [aiInstruction, setAiInstruction] = useState("");
  const [isEditingImage, setIsEditingImage] = useState(false);

  const handleAiImageEdit = async () => {
    if (!logoPreview || !aiInstruction) return;
    setIsEditingImage(true);
    try {
      const result = await editImage({ 
        imageUri: logoPreview, 
        instruction: aiInstruction 
      });
      setLogoPreview(result.editedImageUri);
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
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto">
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
            <div className="flex flex-col lg:flex-row items-start gap-10">
              <div className="space-y-6 w-full lg:w-48">
                <div className="w-full aspect-square bg-accent/30 border border-dashed border-border flex flex-col items-center justify-center relative group">
                  {logoPreview ? (
                    <>
                      <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-contain p-4" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                        <Button variant="ghost" className="text-white text-[8px] uppercase tracking-widest h-auto p-2">
                          <Edit2 className="w-3 h-3 mr-2" /> Replace
                        </Button>
                        <input 
                          type="file" 
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={handleFileChange}
                        />
                        <Button 
                          variant="destructive" 
                          size="icon" 
                          className="w-6 h-6 rounded-none"
                          onClick={() => setLogoPreview(null)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-muted-foreground mb-4" />
                      <p className="text-[8px] uppercase tracking-widest text-muted-foreground text-center px-4">Upload Official Logo</p>
                      <input 
                        type="file" 
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                        onChange={handleFileChange}
                      />
                    </>
                  )}
                </div>

                {/* AI Logo Refiner */}
                {logoPreview && (
                  <div className="p-4 bg-primary/5 border border-primary/20 space-y-3">
                    <div className="flex items-center space-x-2">
                      <Wand2 className="w-3 h-3 text-primary" />
                      <span className="text-[8px] uppercase tracking-widest text-primary font-bold">AI Refiner</span>
                    </div>
                    <Input 
                      value={aiInstruction}
                      onChange={(e) => setAiInstruction(e.target.value)}
                      placeholder="e.g. 'Make it more minimal'"
                      className="h-8 text-[9px] bg-background border-border rounded-none"
                    />
                    <Button 
                      disabled={isEditingImage || !aiInstruction}
                      onClick={handleAiImageEdit}
                      className="w-full h-8 text-[8px] uppercase tracking-widest rounded-none bg-primary text-primary-foreground"
                    >
                      {isEditingImage ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    </Button>
                  </div>
                )}
              </div>
              
              <div className="flex-1 w-full space-y-6">
                <div className="space-y-3">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Company Legal Name</Label>
                  <Input className="bg-background border-border rounded-none h-12" defaultValue="Majesty Bistro Group L.L.C" />
                </div>
                <div className="space-y-3">
                  <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Tax Registration Number (TRN)</Label>
                  <Input className="bg-background border-border rounded-none h-12" defaultValue="123-4567-890-SA" />
                </div>
              </div>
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
                <select className="w-full bg-background border border-border text-foreground h-12 px-3 rounded-none text-xs outline-none font-bold tracking-widest">
                  <option>SAR (Saudi Riyal)</option>
                  <option>USD (US Dollar)</option>
                  <option>AED (UAE Dirham)</option>
                </select>
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">Timezone</Label>
                <select className="w-full bg-background border border-border text-foreground h-12 px-3 rounded-none text-xs outline-none font-bold tracking-widest">
                  <option>(GMT+03:00) Riyadh</option>
                  <option>(GMT+04:00) Dubai</option>
                  <option>(GMT+00:00) UTC</option>
                </select>
              </div>
              <div className="space-y-3">
                <Label className="uppercase text-[9px] tracking-widest text-muted-foreground font-bold">System Language</Label>
                <select className="w-full bg-background border border-border text-foreground h-12 px-3 rounded-none text-xs outline-none font-bold tracking-widest">
                  <option>English (Executive)</option>
                  <option>Arabic (Modern Standard)</option>
                </select>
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
