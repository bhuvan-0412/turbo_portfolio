import { motion } from "framer-motion";
import { Fingerprint, Zap, Sparkles, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const FACTS = [
  "Bhuvan loves playing Valorant even though it ragebaits him.",
  "Vishal can sleep through the whole day and still be tired.",
  "Ram Tejesh can play cricket all day.",
];

export function TeamIdentity() {
  return (
    <section id="identity" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="// identification"
          title="Team Identity"
          description="An engineering crew operating at full throttle — diverse disciplines, one shared mission."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass glass-hover hud-border rounded-2xl p-6 lg:col-span-2"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-md border border-[var(--cyan-glow)]/30 bg-[var(--cyan-glow)]/10 p-2">
                <Fingerprint className="h-5 w-5 text-[var(--cyan-glow)]" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  team.designation
                </div>
                <div className="font-display text-2xl font-bold tracking-[0.2em] text-glow">TURBO</div>
              </div>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">
              We are a team of engineering students passionate about{" "}
              <span className="text-foreground">AI</span>,{" "}
              <span className="text-foreground">embedded systems</span>,{" "}
              <span className="text-foreground">software engineering</span>,{" "}
              <span className="text-foreground">mathematics</span>, and building impactful
              technology-driven solutions.
            </p>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-border bg-background/40 px-4 py-3">
              <MapPin className="h-4 w-4 text-[var(--cyan-glow)]" />
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Origin //
              </span>
              <span className="text-sm text-foreground">
                BITS Pilani K.K. Birla Goa Campus
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass glass-hover hud-border rounded-2xl p-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-md border border-[var(--cyan-glow)]/30 bg-[var(--cyan-glow)]/10 p-2">
                <Zap className="h-5 w-5 text-[var(--cyan-glow)]" />
              </div>
              <h3 className="font-display text-sm font-bold uppercase tracking-widest">
                Why TURBO
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The name <span className="text-foreground">TURBO</span> represents our fast
              learning mindset, high energy, problem-solving attitude, and passion for
              building innovative technology at full throttle.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass glass-hover hud-border rounded-2xl p-6 lg:col-span-3"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-md border border-[var(--cyan-glow)]/30 bg-[var(--cyan-glow)]/10 p-2">
                <Sparkles className="h-5 w-5 text-[var(--cyan-glow)]" />
              </div>
              <h3 className="font-display text-sm font-bold uppercase tracking-widest">
                Fun Facts // crew.log
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {FACTS.map((f, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-background/40 p-4 font-mono text-xs text-muted-foreground"
                >
                  <span className="text-[var(--cyan-glow)]">[{String(i + 1).padStart(2, "0")}]</span>{" "}
                  {f}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
