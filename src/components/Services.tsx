"use client";

import { motion } from "framer-motion";
import { Sparkles, Clock, Heart, Award } from "lucide-react";
import { siteConfig } from "@/config/site";

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Clock,
  Heart,
  Award,
};

export default function Services() {
  const { services } = siteConfig;

  return (
    <section id="services" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-5xl font-bold">
            <span className="text-gradient">{services.title}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.items.map((service, i) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="group glass rounded-2xl p-8 hover:glow-neon transition-all duration-500"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-neon-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-neon-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-neon-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-base-400 leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <span className="inline-block text-xs font-medium text-warm-400 bg-warm-500/10 px-3 py-1 rounded-full border border-warm-500/20">
                      {service.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
