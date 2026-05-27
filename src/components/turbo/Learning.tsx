import { motion } from "framer-motion";
import { Brain, Cpu, Server, Layers, Radio, Sparkles, Code2, Activity, Package, GitBranch } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const ITEMS = [
  { label: "AI / ML", icon: Brain, hint: "neural · transformers · agents" },
  { label: "Embedded Systems", icon: Cpu, hint: "firmware · rtos · sensors" },
  { label: "Backend Development", icon: Server, hint: "apis · databases · scale" },
  { label: "System Design", icon: Layers, hint: "architecture · tradeoffs" },
  { label: "Signal Processing", icon: Radio, hint: "dsp · filters · audio" },
  { label: "Generative AI", icon: Sparkles, hint: "llms · diffusion · rag" },
  { label: "Software Engineering", icon: Code2, hint: "craft · patterns · oop" },
  { label: "Real-time Systems", icon: Activity, hint: "low-latency · scheduling" },
  { label: "Product Development", icon: Package, hint: "discovery · iteration" },
  { label: "Open Source", icon: GitBranch, hint: "contribute · ship · share" },
];

export function Learning() {
  return (
    <section id="learn" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="// mission.objectives"
          title="What We Want to Learn"
          description="An active learning roadmap — each node a domain we're loading into memory."
        />

        <div className="glass hud-border rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>&gt; loading_modules.sh</span>
            <span className="flex items-center gap-2">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--cyan-glow)]" /> streaming
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ITEMS.map((it, i) => {
              const Icon = it.icon;
              return (
                <motion.div
                  key={it.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="glass-hover group relative overflow-hidden rounded-xl border border-border bg-background/40 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="rounded-md border border-[var(--cyan-glow)]/30 bg-[var(--cyan-glow)]/10 p-1.5">
                      <Icon className="h-4 w-4 text-[var(--cyan-glow)]" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                      node.{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="font-display text-sm font-bold tracking-wide text-foreground">
                    {it.label}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-muted-foreground">{it.hint}</div>
                  <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-[var(--cyan-glow)]/60 to-transparent opacity-50 transition-opacity group-hover:opacity-100" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
