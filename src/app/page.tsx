import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookText, Bot, FileSliders, FileUp } from 'lucide-react';
import { Logo } from '@/components/icons';

export default function Home() {
  const features = [
    {
      icon: <FileUp className="h-10 w-10" />,
      title: 'Effortless Upload',
      description: 'Simply drag and drop your manuscript. We support .docx, .txt, and .pdf formats.',
    },
    {
      icon: <FileSliders className="h-10 w-10" />,
      title: 'Professional Formatting',
      description: 'Customize trim sizes, margins, fonts, and chapter styles to meet publishing standards.',
    },
    {
      icon: <Bot className="h-10 w-10" />,
      title: 'AI Cover Generation',
      description: 'Describe your vision and let our AI create stunning, genre-specific book covers in seconds.',
    },
    {
      icon: <BookText className="h-10 w-10" />,
      title: 'Publish-Ready Exports',
      description: 'Generate industry-compliant PDF and EPUB files for Amazon KDP, IngramSpark, and more.',
    },
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold">Manuscript Masterpiece</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }} asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 py-20 text-center md:px-6 md:py-32">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            From Manuscript to Masterpiece
          </h1>
          <p className="max-w-[700px] text-lg text-muted-foreground md:text-xl">
            The all-in-one platform for authors. Format your book, generate a stunning cover with AI, and prepare for publishing—all in one place.
          </p>
          <Button size="lg" asChild style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
            <Link href="/signup">Start Your Masterpiece Now</Link>
          </Button>
        </section>

        <section id="features" className="w-full bg-card py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="mb-12 text-center font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Everything You Need to Publish
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="border-none bg-transparent shadow-none">
                  <CardHeader className="items-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 text-center md:px-6 md:py-32">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            Ready to bring your book to life?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join thousands of authors who have turned their drafts into professionally published books.
          </p>
          <Button size="lg" className="mt-8" asChild style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
            <Link href="/signup">Get Started for Free</Link>
          </Button>
        </section>
      </main>

      <footer className="border-t bg-card">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-foreground" />
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Manuscript Masterpiece</p>
          </div>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">Terms of Service</Link>
            <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground">Contact Us</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
