import { motion } from "framer-motion";
import { Github, Mail, Linkedin, Twitter, Hexagon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const CONTACTS = [
  { name: "Ram Tejesh", github: "github.com/ramtejesh", email: "ramtejesh@turbo.dev" },
  { name: "Vishal Krishna Borra", github: "github.com/vishal-borra", email: "vishal@turbo.dev" },
  { name: "Bhuvan Thota", github: "github.com/bhuvan-thota", email: "bhuvan@turbo.dev" },
];

export function Footer() {
  return (
    <section id="contact" className="relative pt-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="// transmit.signal"
          title="Contact"
          description="Open a channel. We respond at full throttle."
        />

        <div className="glass hud-border rounded-2xl p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONTACTS.map((c) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-border bg-background/40 p-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--cyan-glow)]">
                  operator
                </div>
                <h3 className="mt-1 font-display text-sm font-bold uppercase tracking-widest text-foreground">
                  {c.name}
                </h3>
                <div className="mt-3 space-y-2 text-xs text-muted-foreground">
                  <a className="flex items-center gap-2 transition-colors hover:text-[var(--cyan-glow)]" href={`https://${c.github}`}>
                    <Github className="h-3.5 w-3.5" /> {c.github}
                  </a>
                  <a className="flex items-center gap-2 transition-colors hover:text-[var(--cyan-glow)]" href={`mailto:${c.email}`}>
                    <Mail className="h-3.5 w-3.5" /> {c.email}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="neon-divider my-8" />

          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <Hexagon className="h-6 w-6 text-[var(--cyan-glow)]" strokeWidth={1.5} />
              <div>
                <div className="font-display text-lg font-bold tracking-[0.25em] text-glow">
                  TURBO
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Team // BITS Pilani Goa
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="rounded-md border border-border bg-background/40 p-2 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-[var(--cyan-glow)]/60 hover:text-[var(--cyan-glow)] hover:shadow-[0_0_20px_oklch(0.86_0.17_200/0.25)]"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
              &gt;_ system_log
            </div>
            <div className="mt-1 font-display text-base tracking-[0.2em] text-[var(--cyan-glow)] text-glow">
              SYSTEM READY FOR INNOVATION.
            </div>
          </div>
        </div>

        <div className="py-8 text-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          © {new Date().getFullYear()} Team TURBO · Built for the internship onboarding assignment
        </div>
      </div>
    </section>
  );
}
