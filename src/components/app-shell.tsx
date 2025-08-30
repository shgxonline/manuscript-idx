'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bookmark,
  Book,
  Menu,
  PlusSquare,
  Settings,
  User,
  BookCopy,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Logo } from './icons';
import React from 'react';
import { useAuth } from '@/contexts/auth-context';

const mainNavItems = [
  { href: '/dashboard', label: 'Library', icon: Book },
  { href: '/upload', label: 'Create', icon: PlusSquare },
  { href: '/saved', label: 'Saved', icon: Bookmark },
  { href: '/profile', label: 'Profile', icon: User },
];

const sidebarNavItems = [
    { href: '/dashboard', label: 'My Books', icon: Book },
    { href: '/templates', label: 'Templates', icon: BookCopy },
    { href: '/settings', label: 'Settings', icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const { currentUser, logout } = useAuth();

  const sidebarContent = (
    <div className="flex flex-col h-full">
        <div className="p-4 border-b">
            <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                <Logo className="h-7 w-7 text-primary" />
                <span className="font-headline text-lg font-bold">Manuscript</span>
            </Link>
        </div>
        <nav className="flex-1 space-y-2 p-4">
        {sidebarNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-muted',
              pathname.startsWith(item.href)
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'text-muted-foreground'
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
        </nav>
        <div className="p-4 mt-auto border-t space-y-2">
            <Link href="/profile" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                <User className="h-6 w-6 rounded-full bg-muted p-1" />
                <div>
                    <p className="font-semibold text-sm">{currentUser?.displayName || 'Jane Doe'}</p>
                    <p className="text-xs text-muted-foreground">{currentUser?.email}</p>
                </div>
            </Link>
            <Button variant="ghost" className="w-full justify-start" onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                Log Out
            </Button>
        </div>
    </div>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[240px_1fr]">
      <aside className="hidden border-r bg-card md:block">
        {sidebarContent}
      </aside>
      <div className="flex flex-col">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[240px] p-0">
                {sidebarContent}
            </SheetContent>
          </Sheet>
          {/* Header content can go here, e.g. search bar */}
        </header>
        <main className="flex-1 bg-background p-4 sm:p-6 md:p-8">{children}</main>

        {/* This footer is for the bottom nav on mobile */}
        <footer className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card md:hidden">
          <nav className="grid grid-cols-4 h-16">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 text-xs font-medium',
                  pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
                    ? 'text-primary'
                    : 'text-muted-foreground'
                )}
              >
                <item.icon className="h-6 w-6" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </footer>
        {/* Spacer for the fixed mobile bottom nav */}
        <div className="h-16 md:hidden" />
      </div>
    </div>
  );
}
