"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const navItems = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-4">
        <div className="glass rounded-2xl max-w-5xl mx-auto">
          <div className="flex items-center justify-between h-14 px-6">
            <a href="#accueil" className="text-lg font-bold text-gradient">
              {siteConfig.name}
            </a>

            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-base-300 hover:text-neon-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="px-5 py-2 rounded-full bg-neon-500/20 text-neon-400 text-sm font-medium border border-neon-500/30 hover:bg-neon-500/30 transition-all"
              >
                Devis gratuit
              </a>
            </nav>

            <button
              className="md:hidden p-2 text-base-300"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {open && (
            <nav className="md:hidden border-t border-white/5 px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-base-300 hover:text-neon-400 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="block text-center px-5 py-2 rounded-full bg-neon-500/20 text-neon-400 text-sm font-medium border border-neon-500/30"
                onClick={() => setOpen(false)}
              >
                Devis gratuit
              </a>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
