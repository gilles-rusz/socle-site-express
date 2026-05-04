"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { hero, highlights } = siteConfig;

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-mesh"
    >
      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-warm-500/8 rounded-full blur-[100px] animate-pulse" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-neon-400 mb-6">
            {hero.overtitle}
          </p>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.9] mb-4">
            <span className="text-gradient">{hero.title}</span>
          </h1>

          <p className="text-xl sm:text-2xl text-base-300 font-light mb-6">
            {hero.subtitle}
          </p>

          <p className="text-base text-base-400 max-w-xl mx-auto mb-10 leading-relaxed">
            {hero.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <a
            href={hero.ctaHref}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-neon-500 to-neon-600 text-white font-semibold hover:from-neon-400 hover:to-neon-500 transition-all shadow-lg shadow-neon-500/25 glow-neon"
          >
            {hero.cta}
          </a>
          <a
            href={hero.secondaryCtaHref}
            className="px-8 py-4 rounded-full glass-light text-base-200 font-semibold hover:bg-white/10 transition-all"
          >
            {hero.secondaryCta}
          </a>
        </motion.div>

        {/* Highlights bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex justify-center gap-8 sm:gap-16"
        >
          {highlights.map((h, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-gradient">
                {h.value}
              </div>
              <div className="text-xs sm:text-sm text-base-400 mt-1">
                {h.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-5 h-5 text-base-500" />
      </motion.div>
    </section>
  );
}
