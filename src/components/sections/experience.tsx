"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, LayoutTemplate, Sparkles } from "lucide-react";

import { siteConfig } from "@/content/site";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  const { experience, services } = siteConfig;

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
            Experience
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Blending product design and interface engineering.
          </h2>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          {experience.map((item) => (
            <div key={item.company} className="flex gap-4">
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#8B5CF6] via-[#A855F7] to-[#DB2777] text-white/95 shadow-soft-glow">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-1.5 rounded-2xl border border-white/10 bg-black/40 p-4 shadow-[0_18px_70px_rgba(0,0,0,0.8)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-white/90">
                      {item.role}
                    </p>
                    <p className="text-xs text-white/55">{item.company}</p>
                  </div>
                  <p className="text-[11px] text-white/45">{item.period}</p>
                </div>
                <p className="mt-2 text-xs text-white/70">{item.summary}</p>
                {item.bullets && item.bullets.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-xs text-white/65">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-1.5">
                        <span className="mt-[6px] h-1 w-1 rounded-full bg-white/45" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
            Services
          </p>
          <div className="grid gap-3 md:grid-cols-1">
            {services.map((service) => {
              const Icon = getServiceIcon(service.title);
              return (
                <Card
                  key={service.title}
                  className="flex items-start gap-3 rounded-2xl border-white/12 bg-white/5 p-3.5 text-xs text-white/75 shadow-[0_18px_70px_rgba(0,0,0,0.8)]"
                >
                  <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-xl bg-black/60 text-white/85">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-white/85">
                      {service.title}
                    </p>
                    <p className="text-[11px] text-white/65">
                      {service.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function getServiceIcon(title: string) {
  if (title.toLowerCase().includes("system")) return LayoutTemplate;
  if (title.toLowerCase().includes("frontend")) return Code2;
  if (title.toLowerCase().includes("product")) return Sparkles;
  return Sparkles;
}
