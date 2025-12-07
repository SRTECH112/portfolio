"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { useFormStatus } from "react-dom";

import { siteConfig } from "@/content/site";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { sendContact } from "@/app/actions/contact";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  async function action(formData: FormData) {
    setSubmitted(false);
    await sendContact(formData);
    setSubmitted(true);
  }

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
            Contact
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Tell me about your next project.
          </h2>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-white/55">
          <Mail className="h-3.5 w-3.5" />
          <span>{siteConfig.contact.email}</span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)]">
        <Card className="rounded-3xl border-white/12 bg-black/45 p-4 shadow-[0_18px_80px_rgba(0,0,0,0.95)]">
          <form action={action} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
                  Name
                </label>
                <Input
                  name="name"
                  placeholder="How should I call you?"
                  required
                  autoComplete="name"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
                  Email
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="marvinvillaluz112@gmail.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
                Project
              </label>
              <Textarea
                name="message"
                placeholder="Share a few lines about what you would like to build together."
                required
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <SubmitButton />
              {submitted && (
                <p className="text-[11px] text-emerald-300/80">
                  Message sent. I&apos;ll get back to you soon.
                </p>
              )}
            </div>
          </form>
        </Card>

        <div className="space-y-4 rounded-3xl border border-dashed border-white/15 bg-black/30 p-4 text-[11px] text-white/65">
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
            Working together
          </p>
          <p>
            Share links, timelines and any constraints you have in mind. I
            usually respond within 1 business days.
          </p>
          <p>
            For collaborations, speaking or mentoring, feel free to include
            relevant links or context as well.
          </p>
        </div>
      </div>
    </motion.section>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-1.5 px-4 text-[11px]"
    >
      <span>{pending ? "Sending" : "Send message"}</span>
      <Send className="h-3.5 w-3.5" />
    </Button>
  );
}
