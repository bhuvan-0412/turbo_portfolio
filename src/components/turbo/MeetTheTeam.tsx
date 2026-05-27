import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, User2, Trophy, Sparkles, Rocket, Code2, Target } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Member = {
  name: string;
  initials: string;
  role: string;
  college: string;
  about: string;
  interests: string[];
  skills: string[];
  achievements?: string[];
  planning?: string[];
  projects: string[];
  aspiration: string;
  fun: string;
};

const MEMBERS: Member[] = [
  {
    name: "Ram Tejesh",
    initials: "RT",
    role: "Software Engineering Intern @ Swecha",
    college: "BITS Pilani K.K. Birla Goa Campus",
    about:
      "Pre-final year Electronics and Communication Engineering undergraduate currently working as a Software Engineering Intern at Swecha as part of PS-1.",
    interests: ["Algorithmic Problem Solving", "Efficient Software Systems", "AI", "Signal Processing"],
    skills: ["C++", "C", "Python", "HTML5", "DSA", "Competitive Programming", "Graphs & Trees"],
    achievements: ["Solved 300+ problems on Codeforces", "Peak Rating: 1125"],
    planning: ["OOP in C++", "System Design", "TensorFlow", "PyTorch", "Backend Development"],
    projects: ["Audio Noise Reduction System using Python, SciPy, NumPy and DSP algorithms"],
    aspiration:
      "Aspires to become a Software Engineer focused on system optimization and later transition into AI/DSP engineering.",
    fun: "Can play cricket all day.",
  },
  {
    name: "Vishal Krishna Borra",
    initials: "VB",
    role: "ECE Undergrad // Embedded + AI",
    college: "BITS Pilani K.K. Birla Goa Campus",
    about:
      "Second-year Electronics and Communication Engineering undergraduate passionate about AI-driven technologies, embedded software, and innovative engineering projects.",
    interests: ["Embedded Systems", "Artificial Intelligence", "Problem Solving", "AI-driven Technologies"],
    skills: ["C", "Python", "Digital Design & Logic", "Embedded Systems Basics", "Linux", "Git", "VS Code", "Algorithm Design", "AI Prompt Engineering"],
    projects: [
      "ADHOC Drone Networks and Underwater Subsystems under Dr. Sarang C. Dhongdi",
      "PID Controls for Drone Systems under Dr. Tarakanath Kobaku",
    ],
    aspiration: "Aspires to work in Embedded Software and AI-driven technologies.",
    fun: "Can sleep through the whole day and still be tired.",
  },
  {
    name: "Bhuvan Thota",
    initials: "BT",
    role: "M.Sc. Math + B.E. Electronics & Instrumentation",
    college: "BITS Pilani K.K. Birla Goa Campus",
    about:
      "Student pursuing M.Sc. Mathematics and B.E. Electronics and Instrumentation with interests in AI-driven solutions and impactful product development.",
    interests: ["Mathematics", "AI", "Technology", "Product Development", "Problem Solving"],
    skills: ["Python", "C", "C++", "HTML", "CSS", "JavaScript", "Git & GitHub", "Adobe Premiere Pro", "Adobe After Effects"],
    planning: ["Machine Learning", "Deep Learning", "Generative AI", "Backend Development", "Product Management"],
    projects: [
      "Lead Generation Voicebot Testing",
      "AI Conversational Bot QA Testing",
      "Mathematics & Statistics Projects",
      "Dynamic Programming & Optimization Solvers",
    ],
    aspiration: "Aspires to become an AI/ML Engineer and also explore Product Management.",
    fun: "Loves playing Valorant even though it ragebaits him.",
  },
];

function TiltCard({ member, index }: { member: Member; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="glass glass-hover hud-border scanline group relative h-full overflow-hidden rounded-2xl p-6"
      >
        <div className="mb-5 flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--cyan-glow)]/40 to-[var(--blue-glow)]/40 blur-md" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--cyan-glow)]/50 bg-background/60 font-display text-xl font-bold text-[var(--cyan-glow)] text-glow">
              {member.initials}
            </div>
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--cyan-glow)]">
              member.0{index + 1}
            </div>
            <h3 className="truncate font-display text-lg font-bold tracking-wide text-foreground">
              {member.name}
            </h3>
            <p className="truncate text-xs text-muted-foreground">{member.role}</p>
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2 rounded-md border border-border bg-background/40 px-3 py-2 text-xs">
          <GraduationCap className="h-3.5 w-3.5 text-[var(--cyan-glow)]" />
          <span className="text-muted-foreground">{member.college}</span>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{member.about}</p>

        <Section icon={User2} title="Interests">
          <Tags items={member.interests} />
        </Section>

        <Section icon={Code2} title="Skills">
          <Tags items={member.skills} variant="solid" />
        </Section>

        {member.achievements && (
          <Section icon={Trophy} title="Achievements">
            <ul className="space-y-1 text-xs text-muted-foreground">
              {member.achievements.map((a) => (
                <li key={a} className="flex gap-2">
                  <span className="text-[var(--cyan-glow)]">▸</span> {a}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {member.planning && (
          <Section icon={Target} title="Planning to Learn">
            <Tags items={member.planning} variant="dashed" />
          </Section>
        )}

        <Section icon={Rocket} title={member.projects.length > 1 ? "Projects" : "Project"}>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {member.projects.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-[var(--cyan-glow)]">▸</span> {p}
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={Target} title="Aspiration">
          <p className="text-xs text-muted-foreground">{member.aspiration}</p>
        </Section>

        <div className="mt-5 rounded-lg border border-[var(--cyan-glow)]/20 bg-[var(--cyan-glow)]/5 p-3">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--cyan-glow)]">
            <Sparkles className="h-3 w-3" /> fun.fact
          </div>
          <p className="mt-1 text-xs text-foreground/90">{member.fun}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Section({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3 w-3 text-[var(--cyan-glow)]" /> {title}
      </div>
      {children}
    </div>
  );
}

function Tags({ items, variant = "outline" }: { items: string[]; variant?: "outline" | "solid" | "dashed" }) {
  const base =
    "inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider transition-colors";
  const styles = {
    outline: "border border-[var(--cyan-glow)]/30 text-[var(--cyan-glow)]/90 hover:bg-[var(--cyan-glow)]/10",
    solid: "border border-border bg-background/60 text-foreground/80 hover:border-[var(--cyan-glow)]/50",
    dashed: "border border-dashed border-[var(--blue-glow)]/40 text-[var(--blue-glow)]/90",
  } as const;
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span key={t} className={`${base} ${styles[variant]}`}>{t}</span>
      ))}
    </div>
  );
}

export function MeetTheTeam() {
  return (
    <section id="team" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="// crew.manifest"
          title="Meet the Team"
          description="Three operators, one signal. Hover the cards to engage the HUD."
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MEMBERS.map((m, i) => (
            <TiltCard key={m.name} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
