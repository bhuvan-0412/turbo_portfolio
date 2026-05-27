import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Radio, Sigma, Activity, Code2, Brain } from "lucide-react";

const STATUS = [
  { label: "TEAM STATUS", value: "ONLINE", color: "var(--cyan-glow)" },
  { label: "COLLAB MODE", value: "ACTIVE", color: "var(--cyan-glow)" },
  { label: "INNOVATION LEVEL", value: "HIGH", color: "var(--cyan-glow)" },
];

const SNIPPETS = [
  { code: "while(true) { learn(); build(); ship(); }", icon: Code2, top: "12%", left: "6%" },
  { code: "model.fit(X_train, y_train, epochs=42)", icon: Brain, top: "22%", right: "8%" },
  { code: "signal = lowpass(noisy, fc=2.4kHz)", icon: Radio, bottom: "26%", left: "4%" },
  { code: "∇·E = ρ/ε₀   //  Maxwell I", icon: Sigma, bottom: "18%", right: "6%" },
];

function Typewriter({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), 35);
    return () => clearTimeout(t);
  }, [n, text]);
  return <span className="caret">{text.slice(0, n)}</span>;
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28">
      {/* Floating code snippets */}
      {SNIPPETS.map((s, i) => {
        const Icon = s.icon;
        return (
          <motion.div
            key={i}
            className="absolute hidden md:block"
            style={{
              top: s.top,
              left: (s as any).left,
              right: (s as any).right,
              bottom: (s as any).bottom,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.2, duration: 0.8 }}
          >
            <div className="glass float-y rounded-lg px-3 py-2 font-mono text-[11px] text-[var(--cyan-glow)]/90 shadow-[0_0_30px_oklch(0.65_0.22_250/0.18)]">
              <div className="flex items-center gap-2">
                <Icon className="h-3 w-3" />
                <span>{s.code}</span>
              </div>
            </div>
          </motion.div>
        );
      })}

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--cyan-glow)]/30 bg-background/40 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--cyan-glow)] backdrop-blur"
        >
          <Activity className="h-3 w-3" />
          Engineering Team // Init Sequence
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="font-display text-6xl font-black tracking-[0.18em] text-foreground md:text-8xl lg:text-9xl"
        >
          <span className="bg-gradient-to-b from-foreground via-foreground to-[var(--cyan-glow)] bg-clip-text text-transparent text-glow">
            TURBO
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mx-auto mt-6 max-w-2xl font-display text-base tracking-widest text-muted-foreground md:text-lg"
        >
          Fast minds. Bold ideas. Infinite possibilities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-3 font-mono text-xs text-[var(--cyan-glow)]/80"
        >
          &gt;_ <Typewriter text="initializing turbo.engineering.module ... ready" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#team"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-md border border-[var(--cyan-glow)]/60 bg-[var(--cyan-glow)]/10 px-6 py-3 font-display text-sm font-semibold uppercase tracking-widest text-foreground shadow-[0_0_24px_oklch(0.86_0.17_200/0.25)] transition-all hover:bg-[var(--cyan-glow)]/20 hover:shadow-[0_0_40px_oklch(0.86_0.17_200/0.45)]"
          >
            <Cpu className="h-4 w-4 text-[var(--cyan-glow)]" />
            Launch Engineering Dashboard
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-700 group-hover:left-full" />
          </a>
          <a
            href="#identity"
            className="rounded-md border border-border bg-background/40 px-6 py-3 font-display text-sm font-medium uppercase tracking-widest text-muted-foreground backdrop-blur transition-colors hover:border-[var(--cyan-glow)]/40 hover:text-foreground"
          >
            View Team Identity
          </a>
        </motion.div>

        {/* HUD System Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mx-auto mt-16 max-w-3xl"
        >
          <div className="glass hud-border relative overflow-hidden rounded-xl p-4 scanline">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>// system.panel</span>
              <span>v1.0.0</span>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {STATUS.map((s) => (
                <div key={s.label} className="rounded-lg border border-[var(--cyan-glow)]/20 bg-background/40 p-3 text-left">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
                  <div className="mt-1 flex items-center gap-2 font-display text-base font-bold text-foreground">
                    <span className="pulse-dot h-2 w-2 rounded-full" style={{ background: s.color }} />
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[9px] uppercase tracking-widest text-muted-foreground md:grid-cols-6">
              {["AI", "Embedded", "Software", "Math", "Signal Proc", "Problem Solve"].map((d) => (
                <span key={d} className="rounded border border-border bg-background/40 px-2 py-1 text-center">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
