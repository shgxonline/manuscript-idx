"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { generateBookCover, refineBookCover } from "@/ai/flows";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Loader, Wand2, ArrowLeft, RefreshCw, Download, Edit } from "lucide-react";
import Link from 'next/link';

const styles = ["Fantasy", "Sci-Fi", "Romance", "Thriller", "Historical", "Minimalist", "Vintage"];

const formSchema = z.object({
  description: z.string().min(10, "Please provide a more detailed description."),
  style: z.enum(["Fantasy", "Sci-Fi", "Romance", "Thriller", "Historical", "Minimalist", "Vintage"]),
  keywords: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function CoverGeneratorPage() {
  const { toast } = useToast();
  const [generatedCover, setGeneratedCover] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      style: "Fantasy",
      keywords: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setGeneratedCover(null);
    try {
      const result = await generateBookCover(data);
      if (result.coverDataUri) {
        setGeneratedCover(result.coverDataUri);
        toast({ title: "Cover Generated!", description: "Your new book cover is ready." });
      } else {
        throw new Error("AI did not return a cover image.");
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate cover. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRefine = async () => {
    setIsRefining(true);
    const data = form.getValues();
    if (!data.description || !data.keywords) {
        toast({
            variant: "destructive",
            title: "Refinement Failed",
            description: "Description and keywords are needed to refine the cover."
        });
        setIsRefining(false);
        return;
    }

    try {
        const result = await refineBookCover({ coverDescription: data.description, style: data.style, keywords: data.keywords});
        if (result.coverImage) {
            setGeneratedCover(result.coverImage);
            toast({ title: "Cover Refined!", description: "The book cover has been updated." });
        } else {
            throw new Error("AI did not return a refined image.");
        }
    } catch (error) {
        console.error(error);
        toast({
            variant: "destructive",
            title: "Refinement Failed",
            description: "Could not refine the cover. Please try again.",
        });
    } finally {
        setIsRefining(false);
    }
  };
  
  const handleDownload = () => {
    if (generatedCover) {
      const link = document.createElement('a');
      link.href = generatedCover;
      link.download = 'book-cover.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
       toast({ title: "Download Started", description: "Your cover is being downloaded." });
    }
  };


  return (
    <div className="container mx-auto">
       <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" />
        Back to Library
      </Link>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">AI Cover Generator</h1>
          <p className="text-muted-foreground">Create a stunning cover for your book.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lg:order-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-lg">Design Your Cover</CardTitle>
              <CardDescription>Provide the details and let our AI work its magic.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Detailed Description</FormLabel>
                        <FormControl>
                          <Textarea rows={5} placeholder="e.g., A lone astronaut on a desolate red planet, looking at a distant blue nebula." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="style"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Style</FormLabel>
                        <div className="flex flex-wrap gap-2">
                          {styles.map((style) => (
                            <Button
                              key={style}
                              type="button"
                              variant={field.value === style ? "default" : "outline"}
                              className="capitalize"
                              onClick={() => field.onChange(style)}
                            >
                              {style}
                            </Button>
                          ))}
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="keywords"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Keywords (for refinement)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., dark, minimalist, golden title" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button type="submit" disabled={isLoading} className="flex-1" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                      {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                      Generate Cover
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:order-2">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Generated Cover</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[3/4] w-full bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                {isLoading && (
                  <div className="text-center text-muted-foreground p-4">
                    <Loader className="mx-auto h-8 w-8 animate-spin" />
                    <p className="mt-2">Generating your masterpiece...</p>
                  </div>
                )}
                {!isLoading && !generatedCover && (
                  <div className="text-center text-muted-foreground p-4">
                    <Wand2 className="mx-auto h-8 w-8" />
                    <p className="mt-2">Your generated cover will appear here.</p>
                  </div>
                )}
                {generatedCover && (
                   <Image
                    src={generatedCover}
                    alt="AI generated book cover"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    data-ai-hint="book cover"
                  />
                )}
                 {generatedCover && (
                    <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-2 sm:gap-4">
                        <Button variant="outline" size="icon" onClick={() => form.handleSubmit(onSubmit)()} disabled={isLoading || isRefining}><RefreshCw className="h-5 w-5" /> <span className="sr-only">Regenerate</span></Button>
                        <Button variant="outline" size="icon" onClick={handleRefine} disabled={isLoading || isRefining}>
                          {isRefining ? <Loader className="h-5 w-5 animate-spin" /> : <Edit className="h-5 w-5" />}
                          <span className="sr-only">Refine</span>
                        </Button>
                        <Button variant="outline" size="icon" onClick={handleDownload}><Download className="h-5 w-5" /> <span className="sr-only">Download</span></Button>
                    </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
