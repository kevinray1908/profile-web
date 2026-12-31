"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/faq", label: "FAQ" },
  { href: "/links", label: "Links" },
  { href: "/tech-stack", label: "Tech Stack" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-border bg-white/80 backdrop-blur-md sticky top-0 z-[60]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-display font-black text-xl tracking-tighter text-foreground"
          >
            KEVIN<span className="text-accent">.</span>
          </Link>

          <div className="hidden md:flex flex-1 items-center justify-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-mono text-[15px] font-bold uppercase tracking-widest ${
                  pathname === link.href ? "text-accent" : "text-muted"
                } transition-colors`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
