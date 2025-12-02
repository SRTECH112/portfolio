"use client";

import Link from "next/link";
import { Github, Linkedin, Dribbble } from "lucide-react";

import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function getIcon(platform: string) {
  switch (platform) {
    case "github":
      return Github;
    case "linkedin":
      return Linkedin;
    case "dribbble":
      return Dribbble;
    default:
      return null;
  }
}

export function Navbar() {
  const handleContactClick = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4 md:px-8">
      <div className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-6 rounded-full border border-white/10 bg-black/40 px-4 py-2.5 text-xs shadow-[0_18px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-medium tracking-tight text-white/80"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#8B5CF6] via-[#A855F7] to-[#DB2777] text-[11px] font-semibold shadow-soft-glow">
            {siteConfig.profile.name.charAt(0)}
          </span>
          <span className="hidden sm:inline">{siteConfig.profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-[11px] font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 sm:flex">
            {siteConfig.socials.slice(0, 3).map((social) => {
              const Icon = getIcon(social.platform);
              if (!Icon) return null;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 backdrop-blur-xl transition-all hover:border-white/40 hover:bg-white/15 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              );
            })}
          </div>

          <Button
            variant="primary"
            size="sm"
            className="px-4 text-[11px]"
            onClick={handleContactClick}
          >
            Let&apos;s talk
          </Button>
        </div>
      </div>
    </header>
  );
}
