const groups = [
  { title: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "JavaScript", "HTML", "CSS", "Bootstrap"] },
  { title: "Backend", items: ["Node.js", "Express.js", "MongoDB"] },
  { title: "AI & Automation", items: ["n8n Automation", "OpenAI APIs"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "VS Code", "Supabase", "WordPress"] },
  { title: "Languages", items: ["Java", "JavaScript", "C"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="blob bg-primary/50 size-[400px] top-1/2 -right-40 animate-blob" />
      <div className="container mx-auto px-6 relative">
        <div className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Skills</div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl">
          My toolkit for shipping <span className="text-gradient">fast & well.</span>
        </h2>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g) => (
            <div key={g.title} className="glass rounded-2xl p-6 hover:bg-white/10 transition group">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-lg">{g.title}</h3>
                <div className="size-2 rounded-full bg-primary glow-primary" />
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 glass-strong rounded-2xl p-6 overflow-hidden">
          <div className="flex gap-8 animate-[shimmer_20s_linear_infinite] whitespace-nowrap text-2xl font-mono text-muted-foreground/60">
            {Array(2).fill(0).map((_, i) => (
              <div key={i} className="flex gap-8">
                {["React", "Node.js", "MongoDB", "n8n", "OpenAI", "Next.js", "Tailwind", "Supabase", "Express", "TypeScript"].map((t) => (
                  <span key={t + i} className="hover:text-primary transition-colors">{t} ●</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
