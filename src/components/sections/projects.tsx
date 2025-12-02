"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/content/site";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  const { projects } = siteConfig;

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
            Selected work
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Projects that blend narrative, depth and interaction.
          </h2>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => {
          const url = project.videoUrl ?? project.href;

          return (
            <motion.div
              key={project.title}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <Card className="group flex h-full flex-col justify-between rounded-3xl border-white/12 bg-white/5 p-4 shadow-[0_18px_70px_rgba(0,0,0,0.8)]">
                <div className="space-y-3">
                  {project.highlight ? (
                    <Badge tone="accent" className="text-[10px]">
                      {project.highlight}
                    </Badge>
                  ) : null}
                  <h3 className="text-lg font-medium tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/70">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <Badge
                        key={tag}
                        className="bg-black/40 px-2.5 py-1 text-[10px] text-white/65"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {url ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="group/button h-9 px-3 text-[11px] text-white/75 hover:bg-white/10"
                    >
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1"
                      >
                        <span>View project</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
