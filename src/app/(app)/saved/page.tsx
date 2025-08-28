import { Bookmark } from "lucide-react";

export default function SavedPage() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center h-full text-center">
        <Bookmark className="w-16 h-16 text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold font-headline">Saved Items</h1>
        <p className="text-muted-foreground mt-2">This is where your saved book covers and templates will appear.</p>
    </div>
  );
}
