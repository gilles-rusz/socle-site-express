"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Contact() {
  const { contact } = siteConfig;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-warm-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-5xl font-bold mb-3">
            <span className="text-gradient">{contact.title}</span>
          </h2>
          <p className="text-base-400">{contact.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {status === "sent" ? (
            <div className="glass rounded-3xl p-12 text-center glow-neon">
              <CheckCircle className="w-14 h-14 text-neon-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                Message envoyé !
              </h3>
              <p className="text-base-400 mb-6">
                Merci, je vous réponds sous 24h.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="text-sm text-neon-400 hover:text-neon-300 font-medium"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-8 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-base-300 mb-2"
                  >
                    {contact.fields.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-base-500 focus:border-neon-500/50 focus:ring-1 focus:ring-neon-500/25 outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-base-300 mb-2"
                  >
                    {contact.fields.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-base-500 focus:border-neon-500/50 focus:ring-1 focus:ring-neon-500/25 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-base-300 mb-2"
                >
                  {contact.fields.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-base-500 focus:border-neon-500/50 focus:ring-1 focus:ring-neon-500/25 outline-none transition-all resize-none"
                />
              </div>

              {status === "error" && (
                <p className="text-red-400 text-sm">
                  Erreur lors de l&apos;envoi. Contactez-moi directement à{" "}
                  {siteConfig.email}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-neon-500 to-neon-600 text-white font-semibold hover:from-neon-400 hover:to-neon-500 disabled:opacity-50 transition-all shadow-lg shadow-neon-500/20"
              >
                <Send size={18} />
                {status === "sending"
                  ? "Envoi..."
                  : contact.fields.submit}
              </button>

              {/* Contact direct */}
              <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4 border-t border-white/5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center justify-center gap-2 text-sm text-base-400 hover:text-neon-400 transition-colors"
                >
                  <Mail size={16} />
                  {siteConfig.email}
                </a>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center justify-center gap-2 text-sm text-base-400 hover:text-neon-400 transition-colors"
                >
                  <Phone size={16} />
                  {siteConfig.phone}
                </a>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
