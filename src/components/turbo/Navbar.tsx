import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Hexagon, Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#identity", label: "Team Identity" },
  { href: "#team", label: "Meet the Team" },
  { href: "#learn", label: "What We Want to Learn" },
  { href: "#workflow", label: "Team Working Style" },
  { href: "#skills", label: "Our Skills Map" },
  { href: "#opensource", label: "Open Source Interests" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`glass relative flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${
            scrolled ? "shadow-[0_8px_40px_oklch(0.65_0.22_250/0.15)]" : ""
          }`}
        >
          <a href="#home" className="flex items-center gap-2">
            <Hexagon className="h-6 w-6 text-[var(--cyan-glow)]" strokeWidth={1.5} />
            <span className="font-display text-lg font-bold tracking-[0.25em] text-glow">
              TURBO
            </span>
          </a>

          <nav className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative rounded-md px-3 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="absolute bottom-1 left-3 right-3 h-px scale-x-0 bg-[var(--cyan-glow)] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[var(--cyan-glow)]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Online
            </span>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="xl:hidden rounded-md p-2 text-foreground"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="glass mt-2 rounded-2xl p-2 xl:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-4 py-3 text-sm uppercase tracking-wider text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.header>
  );
}
