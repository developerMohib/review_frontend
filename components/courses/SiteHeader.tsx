import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import CartLink from "@/components/courses/CartLink";

export default function SiteHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight">
          CodeRabbit <span className="text-primary">Courses</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-2">
          <Link href="/login" className={buttonVariants({ variant: "ghost" })}>
            Sign in
          </Link>
          <CartLink />
        </nav>
      </div>
    </header>
  );
}
