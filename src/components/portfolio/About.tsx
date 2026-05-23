import { Brain, Code2, Zap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <div className="text-xs font-mono text-primary uppercase tracking-widest mb-3">About me</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Engineering ideas into <span className="text-gradient">real products.</span>
          </h2>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a Computer Engineering student passionate about building modern web
              applications, AI-powered SaaS tools, and automation systems. I specialize
              in <span className="text-foreground font-medium">MERN Stack</span>,{" "}
              <span className="text-foreground font-medium">React</span>,{" "}
              <span className="text-foreground font-medium">Node.js</span>,{" "}
              <span className="text-foreground font-medium">MongoDB</span>, and workflow
              automation using <span className="text-foreground font-medium">n8n</span>.
            </p>
            <p>
              I enjoy solving real-world problems using AI, APIs, and scalable full-stack
              solutions — and I'm currently deep in building lead generation automation
              systems and exploring AI SaaS products.
            </p>
          </div>

          <div className="grid sm:grid-cols-1 gap-4">
            {[
              { icon: Brain, t: "AI SaaS Products", d: "Interested in building intelligent, AI-first SaaS tools." },
              { icon: Zap, t: "Lead Generation Automation", d: "Crafting end-to-end automation pipelines with n8n & APIs." },
              { icon: Code2, t: "Advanced AI Integrations", d: "Learning to wire LLMs into real product workflows." },
            ].map((c) => (
              <div key={c.t} className="glass rounded-2xl p-5 flex gap-4 hover:bg-white/10 transition group">
                <div className="size-11 shrink-0 rounded-xl bg-primary/15 text-primary grid place-items-center group-hover:scale-110 transition">
                  <c.icon className="size-5" />
                </div>
                <div>
                  <div className="font-semibold">{c.t}</div>
                  <div className="text-sm text-muted-foreground mt-1">{c.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
