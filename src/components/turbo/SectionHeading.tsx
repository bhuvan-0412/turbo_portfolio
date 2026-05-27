import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--cyan-glow)]/30 bg-[var(--cyan-glow)]/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--cyan-glow)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--cyan-glow)] pulse-dot" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-foreground text-glow md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground md:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
