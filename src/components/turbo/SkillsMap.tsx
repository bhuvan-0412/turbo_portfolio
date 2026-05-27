import { motion } from "framer-motion";
import {
  Terminal, Brain, Cpu, Sigma, Radio, Trophy, Globe, Puzzle, Palette,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const GROUPS = [
  { title: "Programming", icon: Terminal, items: ["C", "C++", "Python", "JavaScript"] },
  { title: "AI & ML", icon: Brain, items: ["AI Prompt Engineering", "AI-driven Tech", "ML (learning)", "Deep Learning (learning)", "Generative AI (learning)"] },
  { title: "Embedded Systems", icon: Cpu, items: ["Digital Design & Logic", "Embedded Basics", "Linux", "PID Controls", "Drone Systems"] },
  { title: "Mathematics", icon: Sigma, items: ["Pure Math", "Statistics", "Dynamic Programming", "Optimization"] },
  { title: "Signal Processing", icon: Radio, items: ["DSP", "SciPy", "NumPy", "Audio Noise Reduction"] },
  { title: "Competitive Programming", icon: Trophy, items: ["Codeforces", "Data Structures", "Graphs & Trees", "Algorithms"] },
  { title: "Web Development", icon: Globe, items: ["HTML5", "CSS", "JavaScript"] },
  { title: "Problem Solving", icon: Puzzle, items: ["Algorithmic Thinking", "System Optimization", "Debugging"] },
  { title: "Design & Creativity", icon: Palette, items: ["Adobe Premiere Pro", "Adobe After Effects", "Product Thinking"] },
];

export function SkillsMap() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="// capability.matrix"
          title="Our Skills Map"
          description="A categorized map of the technologies we operate across — no bars, no percentages, just signal."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass glass-hover hud-border group relative overflow-hidden rounded-2xl p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-md border border-[var(--cyan-glow)]/40 bg-[var(--cyan-glow)]/10 p-2">
                      <Icon className="h-5 w-5 text-[var(--cyan-glow)]" />
                    </div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
                      {g.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    domain.{String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="inline-flex items-center rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground/80 transition-all hover:-translate-y-0.5 hover:border-[var(--cyan-glow)]/60 hover:text-[var(--cyan-glow)] hover:shadow-[0_0_16px_oklch(0.86_0.17_200/0.25)]"
                    >
                      {it}
                    </span>
                  ))}
                </div>

                <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-[var(--cyan-glow)]/40 to-transparent" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
