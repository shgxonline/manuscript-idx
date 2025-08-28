import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Download, Share2, Trash2 } from 'lucide-react';
import { projects } from '@/lib/placeholder-data';

export default function SavedPage() {
    const savedCovers = projects.slice(0, 3).map(p => ({...p, id: `saved-${p.id}`}));

    return (
        <div className="container mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Saved Creations</h1>
                <p className="text-muted-foreground">Your collection of generated book covers.</p>
            </div>

            {savedCovers.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-20">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path></svg>
                    </div>
                    <h2 className="text-xl font-semibold">No Saved Covers Yet</h2>
                    <p className="text-muted-foreground mt-2">Start creating and save your favorite designs to see them here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {savedCovers.map((cover) => (
                        <Card key={cover.id} className="group overflow-hidden">
                            <CardHeader className="p-0 relative">
                                <Image
                                    src={cover.imageUrl}
                                    alt={`Saved cover for ${cover.title}`}
                                    width={600}
                                    height={800}
                                    className="w-full object-cover aspect-[3/4]"
                                    data-ai-hint={cover['data-ai-hint']}
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <Button variant="outline" size="icon"><Download className="h-5 w-5" /></Button>
                                    <Button variant="outline" size="icon"><Share2 className="h-5 w-5" /></Button>
                                    <Button variant="destructive" size="icon"><Trash2 className="h-5 w-5" /></Button>
                                </div>
                            </CardHeader>
                            <CardContent className="p-4">
                                <p className="font-semibold truncate">{cover.title}</p>
                                <p className="text-sm text-muted-foreground">{cover.genre}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
