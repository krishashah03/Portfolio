import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";

type Project = {
  title: string;
  description: string;
  features: string[];
  stack: string[];
  category: "AI" | "Fullstack" | "Automation";
  live?: string;
  github?: string;
  accent: string;
};

const projects: Project[] = [
  {
    title: "AI Lead Generation SaaS",
    description:
      "AI-powered lead generation and outreach automation platform that extracts business leads from Instagram & Facebook using APIs and n8n workflows, with AI scoring and qualification.",
    features: ["AI Lead Scoring", "Social Extraction", "Automated Workflows", "Supabase DB", "AI Insights"],
    stack: ["React", "Supabase", "n8n", "OpenAI"],
    category: "AI",
    accent: "from-orange-500/30 to-red-500/10",
  },
  {
    title: "MERN E-Commerce Platform",
    description:
      "Full-stack eCommerce platform with product management, authentication, cart, order management, Redux state management, and a fully responsive UI.",
    features: ["Product Filtering", "Auth", "Order Management", "Checkout Flow", "Admin Dashboard"],
    stack: ["MongoDB", "Express", "React", "Node.js", "Redux", "Tailwind"],
    category: "Fullstack",
    live: "https://closette-store.vercel.app/",
    accent: "from-pink-500/25 to-red-500/10",
  },
  {
    title: "Project Management Dashboard",
    description:
      "Team collaboration dashboard to manage projects, tasks and teams with role-based access, session management and email-based authentication.",
    features: ["Projects & Tasks", "Team Management", "Role Access", "Email Auth", "Session Mgmt"],
    stack: ["React", "Node.js", "MongoDB", "Express"],
    category: "Fullstack",
    accent: "from-amber-500/25 to-red-500/10",
  },
  {
    title: "Customer Feedback Automation",
    description:
      "Automation pipeline that collects, analyses and routes customer feedback using AI sentiment analysis and n8n workflows.",
    features: ["Sentiment Analysis", "Auto-Routing", "Reports", "Slack/Email Alerts"],
    stack: ["n8n", "OpenAI", "Node.js"],
    category: "Automation",
    accent: "from-rose-500/25 to-orange-500/10",
  },
  {
    title: "LinkedIn Post Automation",
    description:
      "Automated content engine that generates and schedules LinkedIn posts using AI, complete with topic ideation and tone matching.",
    features: ["AI Content Gen", "Scheduling", "Tone Control", "Analytics"],
    stack: ["n8n", "OpenAI", "LinkedIn API"],
    category: "Automation",
    accent: "from-red-500/30 to-amber-500/10",
  },
];

const filters = ["All", "AI", "Fullstack", "Automation"] as const;

export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative py-28">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Featured work</div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Selected <span className="text-gradient">projects.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 glass rounded-full p-1.5">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  active === f
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_var(--glow)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {shown.map((p) => (
            <article
              key={p.title}
              className="group relative glass rounded-3xl p-7 overflow-hidden hover:bg-white/10 transition-all duration-500 hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              <div className="relative">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="text-xs font-mono text-primary uppercase tracking-wider mb-2">{p.category}</div>
                    <h3 className="text-2xl font-bold">{p.title}</h3>
                  </div>
                  <div className="flex gap-2">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="size-9 grid place-items-center rounded-lg glass hover:bg-white/15" aria-label="GitHub repo">
                        <Github className="size-4" />
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="size-9 grid place-items-center rounded-lg bg-primary text-primary-foreground hover:opacity-90" aria-label="Live demo">
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>

                <ul className="mt-5 grid grid-cols-2 gap-1.5 text-xs text-muted-foreground">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="size-1 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/10 font-mono">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
