import { motion } from "framer-motion";
import { GitFork, Star, Terminal } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const REPOS = [
  { name: "linux", desc: "Kernel hacking & open OS internals.", tags: ["os", "kernel", "c"] },
  { name: "tensorflow", desc: "End-to-end ML platform exploration.", tags: ["ml", "python"] },
  { name: "pytorch", desc: "Deep learning research framework.", tags: ["deep-learning", "research"] },
  { name: "huggingface/transformers", desc: "Models, datasets, pipelines.", tags: ["nlp", "llm"] },
  { name: "facebook/react", desc: "Component-driven UI engineering.", tags: ["web", "ui"] },
  { name: "openai", desc: "Frontier APIs & agent tooling.", tags: ["llm", "agents"] },
  { name: "embedded-systems-community", desc: "Firmware, RTOS, hardware-software co-design.", tags: ["embedded", "rtos"] },
  { name: "ai-research", desc: "Papers, repos, reproductions.", tags: ["research", "ml"] },
  { name: "dsp-signal-processing", desc: "Filters, transforms, audio & sensor DSP.", tags: ["dsp", "audio"] },
];

export function OpenSource() {
  return (
    <section id="opensource" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="// repositories.interest"
          title="Open Source Interests"
          description="Where we read code, file issues, and want to contribute over time."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REPOS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="glass glass-hover hud-border group relative overflow-hidden rounded-xl p-5"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Terminal className="h-3 w-3 text-[var(--cyan-glow)]" />
                  ~/repos
                </span>
                <span className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1"><Star className="h-3 w-3" /> watch</span>
                  <span className="inline-flex items-center gap-1"><GitFork className="h-3 w-3" /> learn</span>
                </span>
              </div>

              <h3 className="font-mono text-base font-semibold text-foreground transition-colors group-hover:text-[var(--cyan-glow)]">
                <span className="text-muted-foreground">$ open </span>
                {r.name}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{r.desc}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[var(--cyan-glow)]/30 bg-[var(--cyan-glow)]/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--cyan-glow)]/90"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-[var(--cyan-glow)]/40 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
