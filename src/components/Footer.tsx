import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-sm text-base-500">{siteConfig.footer.copyright}</p>
        <div className="flex justify-center gap-6 mt-3">
          {siteConfig.social.instagram && (
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-base-500 hover:text-neon-400 transition-colors"
            >
              Instagram
            </a>
          )}
          {siteConfig.social.facebook && (
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-base-500 hover:text-neon-400 transition-colors"
            >
              Facebook
            </a>
          )}
          {siteConfig.social.linkedin && (
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-base-500 hover:text-neon-400 transition-colors"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
