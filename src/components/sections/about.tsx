"use client";

import { motion } from "framer-motion";

import { siteConfig } from "@/content/site";
import { Badge } from "@/components/ui/badge";

export function AboutSection() {
  const { profile, skills } = siteConfig;

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
    >
      <div className="space-y-4">
        <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
          About
        </p>
        <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          A balance of product thinking, visual direction and motion.
        </h2>
        <p className="text-sm leading-relaxed text-white/70 sm:text-[15px]">
          {profile.bio}
        </p>
      </div>

      <div className="space-y-4">
        <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
          Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge
              key={skill}
              className="bg-white/8 px-3 py-1 text-[11px] text-white/75 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-soft-glow"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
