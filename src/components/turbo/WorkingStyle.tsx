import { motion } from "framer-motion";
import { Users, MessagesSquare, Lightbulb, BookOpen, ListChecks, Repeat, Rocket } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const NODES = [
  { label: "Collaborative problem solving", icon: Users },
  { label: "Technical discussions", icon: MessagesSquare },
  { label: "Idea brainstorming", icon: Lightbulb },
  { label: "Learning together", icon: BookOpen },
  { label: "Task coordination", icon: ListChecks },
  { label: "Consistent project discussions", icon: Repeat },
  { label: "Building impactful projects", icon: Rocket },
];

export function WorkingStyle() {
  return (
    <section id="workflow" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="// workflow.protocol"
          title="Team Working Style"
          description="A connected pipeline — every node feeds the next. The signal compounds."
        />

        <div className="relative">
          {/* center glowing rail (desktop) */}
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--cyan-glow)]/50 to-transparent lg:block" />
          <div className="space-y-6">
            {NODES.map((n, i) => {
              const Icon = n.icon;
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={n.label}
                  initial={{ opacity: 0, x: left ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`relative grid grid-cols-1 items-center gap-4 lg:grid-cols-2 ${
                    left ? "" : "lg:[&>*:first-child]:order-2"
                  }`}
                >
                  <div className={left ? "lg:pr-12 lg:text-right" : "lg:pl-12"}>
                    <div className="glass glass-hover hud-border inline-flex w-full max-w-md items-center gap-4 rounded-xl p-4">
                      <div className="shrink-0 rounded-md border border-[var(--cyan-glow)]/40 bg-[var(--cyan-glow)]/10 p-2.5">
                        <Icon className="h-5 w-5 text-[var(--cyan-glow)]" />
                      </div>
                      <div className="text-left">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          stage.{String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
                          {n.label}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* center node */}
                  <div className="hidden lg:flex lg:justify-center">
                    <span className="pulse-dot relative inline-flex h-3 w-3 rounded-full bg-[var(--cyan-glow)] shadow-[0_0_18px_oklch(0.86_0.17_200/0.8)]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
