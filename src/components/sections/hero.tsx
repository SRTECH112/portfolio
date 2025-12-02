"use client";

import { motion } from "framer-motion";
import { ArrowRight, MousePointer2 } from "lucide-react";

import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  const { profile, hero, skills } = siteConfig;

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
    >
      <div className="space-y-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/55 shadow-[0_18px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#A855F7] shadow-soft-glow" />
          <span>{profile.location}</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>
          <p className="max-w-xl text-balance text-sm text-white/70 sm:text-base">
            {hero.subheadline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            className="group px-6 text-sm"
            onClick={() => scrollToId("projects")}
          >
            <span>{hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="group px-6 text-sm text-white/80"
            onClick={() => scrollToId("contact")}
          >
            <MousePointer2 className="mr-2 h-4 w-4" />
            <span>{hero.secondaryCta}</span>
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-white/55">
          <span className="uppercase tracking-[0.2em] text-white/45">
            Selected skills
          </span>
          {skills.slice(0, 4).map((skill) => (
            <Badge key={skill} className="bg-white/8 text-[11px] text-white/70">
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full"
      >
        <div className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-white/0 px-5 pb-5 pt-6 shadow-[0_24px_100px_rgba(0,0,0,0.85)] backdrop-blur-3xl">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                Portfolio
              </p>
              <p className="text-sm font-medium text-white/85">
                {profile.name}
              </p>
              <p className="text-[11px] text-white/50">
                {profile.tagline}
              </p>
            </div>

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#8B5CF6] via-[#A855F7] to-[#DB2777] shadow-soft-glow">
              <span className="text-2xl font-semibold text-white/95">
                {profile.name.charAt(0)}
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-3 rounded-2xl bg-black/40 p-3.5 text-[11px] text-white/60 ring-1 ring-white/5">
            <div className="flex items-center justify-between">
              <span className="text-white/55">Focus</span>
              <span className="text-white/80">
                Product, motion, creative frontend
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/55">Availability</span>
              <span className="text-emerald-300/90">Open for select projects</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/55">Contact</span>
              <span className="text-white/80">{siteConfig.contact.email}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
