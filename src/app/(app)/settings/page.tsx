import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center h-full text-center">
        <Settings className="w-16 h-16 text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground mt-2">Application preferences and settings will be managed from this page.</p>
    </div>
  );
}
