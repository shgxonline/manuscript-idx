"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function FormatPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const [fontBody, setFontBody] = useState('Newsreader');

  const handleSave = () => {
    toast({
      title: 'Formatting Saved',
      description: 'Your formatting settings have been successfully saved.',
    });
  };

  return (
    <div className="container mx-auto">
      <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" />
        Back to Library
      </Link>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Manuscript Formatting</h1>
          <p className="text-muted-foreground">Fine-tune the look and feel of your book.</p>
        </div>
        <Button onClick={handleSave} style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>Save Formatting</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          {/* Trim Size */}
          <Card>
            <CardHeader><CardTitle className="font-headline text-lg">Trim Size</CardTitle></CardHeader>
            <CardContent>
              <Select defaultValue="6x9">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="5x8">5" x 8"</SelectItem>
                  <SelectItem value="6x9">6" x 9" (Standard)</SelectItem>
                  <SelectItem value="8x10">8" x 10"</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Margins */}
          <Card>
            <CardHeader><CardTitle className="font-headline text-lg">Margins (inches)</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><Label htmlFor="margin-top">Top</Label><Input id="margin-top" type="number" defaultValue="0.75" step="0.1" /></div>
                <div><Label htmlFor="margin-bottom">Bottom</Label><Input id="margin-bottom" type="number" defaultValue="0.75" step="0.1" /></div>
                <div><Label htmlFor="margin-inside">Inside</Label><Input id="margin-inside" type="number" defaultValue="0.75" step="0.1" /></div>
                <div><Label htmlFor="margin-outside">Outside</Label><Input id="margin-outside" type="number" defaultValue="0.5" step="0.1" /></div>
              </div>
            </CardContent>
          </Card>

          {/* Fonts */}
          <Card>
            <CardHeader><CardTitle className="font-headline text-lg">Typography</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Body Text Font</Label>
                <Select defaultValue="Newsreader" onValueChange={setFontBody}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Newsreader">Newsreader</SelectItem>
                    <SelectItem value="Noto Sans">Noto Sans</SelectItem>
                    <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                    <SelectItem value="Arial">Arial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Heading Font</Label>
                <Select defaultValue="Newsreader">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Newsreader">Newsreader</SelectItem>
                    <SelectItem value="Noto Sans">Noto Sans</SelectItem>
                    <SelectItem value="Helvetica">Helvetica</SelectItem>
                    <SelectItem value="Georgia">Georgia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
           {/* Chapter Styling */}
          <Card>
            <CardHeader><CardTitle className="font-headline text-lg">Chapter Titles</CardTitle></CardHeader>
            <CardContent>
               <RadioGroup defaultValue="center-large" className="space-y-2">
                    <div className="flex items-center space-x-2"><RadioGroupItem value="center-large" id="c1" /><Label htmlFor="c1">Centered Large</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="left-bold" id="c2" /><Label htmlFor="c2">Left Aligned Bold</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="decorative" id="c3" /><Label htmlFor="c3">Decorative</Label></div>
                </RadioGroup>
            </CardContent>
          </Card>

           {/* Page Numbering */}
           <Card>
            <CardHeader><CardTitle className="font-headline text-lg">Page Numbering</CardTitle></CardHeader>
            <CardContent>
               <RadioGroup defaultValue="bottom-center" className="space-y-2">
                    <div className="flex items-center space-x-2"><RadioGroupItem value="bottom-center" id="p1" /><Label htmlFor="p1">Bottom Center</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="top-outer" id="p2" /><Label htmlFor="p2">Top Outer Corner</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="p3" /><Label htmlFor="p3">No Page Numbers</Label></div>
                </RadioGroup>
            </CardContent>
          </Card>

        </div>

        <div className="lg:col-span-2">
          <Card className="sticky top-8">
            <CardHeader><CardTitle className="font-headline text-lg">Live Preview</CardTitle></CardHeader>
            <CardContent className="h-[80vh] overflow-y-auto bg-white p-8 shadow-inner">
              <div className="prose prose-lg max-w-none" style={{ fontFamily: fontBody }}>
                <h1 className="text-center text-4xl mb-12" style={{fontFamily: 'Newsreader'}}>Chapter One</h1>
                <p>It was a bright cold day in April, and the clocks were striking thirteen. Winston Smith, his chin nuzzled into his breast in an effort to escape the vile wind, slipped quickly through the glass doors of Victory Mansions, though not quickly enough to prevent a swirl of gritty dust from entering along with him.</p>
                <p>The hallway smelt of boiled cabbage and old rag mats. At one end of it a coloured poster, too large for indoor display, had been tacked to the wall. It depicted simply an enormous face, more than a metre wide: the face of a man of about forty-five, with a heavy black moustache and ruggedly handsome features. Winston made for the stairs. It was no use trying the lift. Even at the best of times it was seldom working, and at present the electric current was cut off during daylight hours. It was part of the economy drive in preparation for Hate Week. The flat was seven flights up, and Winston, who was thirty-nine and had a varicose ulcer above his right ankle, went slowly, resting several times on the way. On each landing, opposite the lift-shaft, the poster with the enormous face gazed from the wall. It was one of those pictures which are so contrived that the eyes follow you about when you move. BIG BROTHER IS WATCHING YOU, the caption beneath it ran.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
