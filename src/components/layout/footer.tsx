"use client";

import { Github, Linkedin, Dribbble, Mail } from "lucide-react";

import { siteConfig } from "@/content/site";

function getIcon(platform: string) {
  switch (platform) {
    case "github":
      return Github;
    case "linkedin":
      return Linkedin;
    case "dribbble":
      return Dribbble;
    case "email":
      return Mail;
    default:
      return null;
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-black/40 px-4 py-6 text-xs text-white/40 backdrop-blur-2xl md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <span className="text-[11px] uppercase tracking-[0.2em] text-white/45">
            Portfolio
          </span>
          <span className="text-xs font-medium text-white/70">
            {siteConfig.profile.name}
          </span>
          <span className="text-[11px] text-white/45">
            {siteConfig.profile.tagline} · © {year}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {siteConfig.socials.map((social) => {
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
      </div>
    </footer>
  );
}
