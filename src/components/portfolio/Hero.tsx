import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Sparkles } from "lucide-react";
import profile from "@/assets/profile.jpg";

const roles = [
  "MERN Stack Developer",
  "AI Automation Builder",
  "Full Stack Engineer",
  "SaaS Builder",
];

export function Hero() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = roles[i % roles.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((v) => v + 1);
          }
        }
      },
      del ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden grid-bg">
      <div className="blob bg-primary size-[500px] -top-40 -left-40 animate-blob" />
      <div className="blob bg-primary/60 size-[400px] top-1/3 right-0 animate-blob" style={{ animationDelay: "4s" }} />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-6">
              <Sparkles className="size-3 text-primary" />
              Available for opportunities & collaborations
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Hi, I'm <span className="text-gradient">Krisha Shah.</span>
              <br />
              <span className="text-foreground/90">I build </span>
              <span className="relative inline-block align-baseline w-full sm:w-auto">
                <span className="invisible whitespace-nowrap" aria-hidden="true">
                  {roles.reduce((a, b) => (a.length >= b.length ? a : b))}
                </span>
                <span className="absolute inset-0 text-primary whitespace-nowrap">
                  {text}
                  <span className="cursor-blink text-primary">|</span>
                </span>
              </span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Building AI-powered automation systems, scalable web apps, and modern
              digital experiences. Computer Engineering final-year student crafting
              ambitious SaaS products.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition glow-primary"
              >
                View Projects
                <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </a>
              <a
                href="https://github.com/krishashah03"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm hover:bg-white/10 transition"
                aria-label="GitHub"
              >
                <Github className="size-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/krisha-shah-b90961374/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm hover:bg-white/10 transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4" />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 max-w-md">
              {[
                { n: "5+", l: "Projects Built" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl sm:text-3xl font-bold text-gradient">{s.n}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative justify-self-center">
            <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full" />
            <div className="relative size-72 sm:size-80 lg:size-96 rounded-full glass-strong p-2">
              <img
                src={profile}
                alt="Krisha Shah"
                width={800}
                height={800}
                className="size-full rounded-full object-cover"
              />
            </div>
            <div className="absolute -top-2 -left-4 glass-strong rounded-2xl p-3">
              <div className="font-mono text-xs text-primary">{"<dev/>"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
