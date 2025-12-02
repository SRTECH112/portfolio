"use client";

import { motion } from "framer-motion";

export function FloatingBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-40 left-[-10%] h-80 w-80 rounded-full bg-[#A855F7] opacity-60 blur-3xl"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, 20, -10, 0],
          rotate: [0, 16, -10, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-1/3 right-[-12%] h-72 w-72 rounded-full bg-[#8B5CF6] opacity-55 blur-3xl"
        animate={{
          x: [0, -30, 10, 0],
          y: [0, -24, 12, 0],
          rotate: [0, -14, 10, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      <motion.div
        className="absolute bottom-[-18%] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#4C1D95] opacity-70 blur-[90px]"
        animate={{ y: [0, -36, 8, 0], scale: [1, 1.04, 0.98, 1] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.92),_transparent_60%)]" />
    </div>
  );
}
