import { BookCopy } from "lucide-react";

export default function TemplatesPage() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center h-full text-center">
        <BookCopy className="w-16 h-16 text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold font-headline">Formatting Templates</h1>
        <p className="text-muted-foreground mt-2">Pre-built formatting presets will be available here soon.</p>
    </div>
  );
}
