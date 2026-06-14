"use client";

import { ArrowRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-3xl dark:bg-gold/10" />
        <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-emerald/10 blur-3xl dark:bg-emerald/20" />
      </div>

      <Container>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center py-16 text-center"
        >
          <motion.p
            variants={item}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold"
          >
            {siteConfig.location}
          </motion.p>
          <motion.h1
            variants={item}
            className="font-display text-5xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl"
          >
            {siteConfig.name}
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-4 text-lg font-medium text-emerald sm:text-xl dark:text-gold-soft"
          >
            {siteConfig.tagline}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-base text-foreground/70 sm:text-lg"
          >
            {siteConfig.intro}
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/projects" variant="primary" size="md">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/contact" variant="secondary" size="md">
              Get in Touch
              <Mail className="h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
