import { motion } from "framer-motion";

export function Background() {
  // Floating particles
  const particles = Array.from({ length: 28 });
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[oklch(0.65_0.22_250/0.18)] blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[480px] w-[480px] rounded-full bg-[oklch(0.86_0.17_200/0.12)] blur-[120px]" />
      {particles.map((_, i) => {
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 7) * 0.4;
        const dur = 6 + (i % 5);
        return (
          <motion.span
            key={i}
            className="absolute h-[3px] w-[3px] rounded-full bg-[oklch(0.86_0.17_200)]"
            style={{ left: `${left}%`, top: `${top}%`, boxShadow: "0 0 12px oklch(0.86 0.17 200)" }}
            animate={{ y: [0, -24, 0], opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}
