const steps = [
  { year: "2022", title: "Discovered Frontend", desc: "Started building UIs with HTML, CSS, JavaScript and fell in love with the web." },
  { year: "2023", title: "Mastered MERN Stack", desc: "Moved into full-stack territory with React, Node.js, Express and MongoDB." },
  { year: "2024", title: "AI Automation Era", desc: "Started building AI-powered systems with n8n, OpenAI APIs and workflow automation." },
  { year: "2024", title: "APIs & SaaS Products", desc: "Shipped real SaaS-style projects and explored modern API architectures." },
  { year: "2025", title: "AI Startups & Beyond", desc: "Building independently, exploring AI startups and automation-first products." },
];

export function Journey() {
  return (
    <section id="journey" className="relative py-28">
      <div className="container mx-auto px-6">
        <div className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Journey</div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl">
          From first line of code to <span className="text-gradient">shipping AI products.</span>
        </h2>

        <div className="mt-16 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
          <div className="space-y-10">
            {steps.map((s, i) => (
              <div key={i} className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:pr-12 md:text-right" : "md:pl-12"}`} style={{ direction: "ltr" }}>
                  <div className="glass rounded-2xl p-6 hover:bg-white/10 transition">
                    <div className="text-xs font-mono text-primary mb-2">{s.year}</div>
                    <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 size-4 rounded-full bg-primary glow-primary ring-4 ring-background" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
