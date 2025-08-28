import Link from "next/link";
import { Logo } from "@/components/icons";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <Logo className="h-8 w-8" />
            <span className="font-headline text-2xl font-bold">
              Manuscript Masterpiece
            </span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
