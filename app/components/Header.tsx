"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Button } from "./ui/Button";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-20 bg-background/80 backdrop-blur">
      <div className="absolute inset-x-0 bottom-0 h-px bg-border" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        {/* LEFT: Brand */}
        <Link href="/" className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-lg bg-muted">
            <ShieldCheck className="size-5 text-blue-600" />
          </div>

          <div className="leading-tight">
            <div className="text-base font-semibold tracking-tight text-foreground">
              SkillProof
            </div>
            <div className="text-xs text-muted-foreground sm:text-sm">
              Developer portfolios
            </div>
          </div>
        </Link>

        {/* CENTER: Home-only nav */}
        {isHome && (
          <nav className="hidden md:flex items-center gap-2 text-base">
            <a
              href="#features"
              className="
                rounded-xl
                px-4 py-2
                text-muted-foreground
                hover:bg-muted
                hover:text-foreground
                transition-colors
              "
            >
              Features
            </a>

            <a
              href="#how"
              className="
                rounded-xl
                px-4 py-2
                text-muted-foreground
                hover:bg-muted
                hover:text-foreground
                transition-colors
              "
            >
              How it works
            </a>

            <a
              href="#faq"
              className="
                rounded-xl
                px-4 py-2
                text-muted-foreground
                hover:bg-muted
                hover:text-foreground
                transition-colors
              "
            >
              FAQ
            </a>
          </nav>
        )}

        {/* RIGHT: Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="
              rounded-xl
              px-3 py-2
              text-sm
              font-medium
              text-foreground
              hover:bg-muted
              transition-colors
              whitespace-nowrap
            "
          >
            Log in
          </Link>

          <Link href="/register">
            <Button className="px-3 py-2 text-sm whitespace-nowrap">
              Create Profile
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
