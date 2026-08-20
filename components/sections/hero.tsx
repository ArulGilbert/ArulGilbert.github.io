"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroScene, TrailPath } from "@/components/sections/hero-scene";
import { site } from "@/content/site-data";

const badges = ["Machine Learning", "Computer Vision", "RAG & Agentic Systems", "Voice AI (ASR/TTS)"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent)/0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,hsl(var(--primary)/0.08),transparent_55%)]"
      />
      <div className="container relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative">
          <TrailPath />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary"
          >
            {site.title}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            I build AI systems that understand the real world — from{" "}
            <span className="text-gradient">RAG and agents to computer vision and voice</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            {site.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/projects">
              <Button size="lg">
                Explore My Work <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Work With Me
              </Button>
            </Link>
            <a href={site.resumeFile} download>
              <Button size="lg" variant="ghost">
                <Download className="h-4 w-4" /> Resume
              </Button>
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" /> Explorer at heart
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {badges.map((b) => (
              <Badge key={b} variant="outline">{b}</Badge>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto block"
        >
          <HeroScene />
        </motion.div>
      </div>
    </section>
  );
}
