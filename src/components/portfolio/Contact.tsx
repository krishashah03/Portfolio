import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(`From: ${form.name} <${form.email}>\n\n${form.message}`);
    window.location.href = `mailto:krishashah311@gmail.com?subject=Portfolio Contact&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="blob bg-primary size-[500px] -bottom-40 left-1/2 -translate-x-1/2 animate-blob" />
      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Contact</div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
            Let's build something <span className="text-gradient">amazing together.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Have an idea, a project, or just want to say hi? Drop me a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6 max-w-5xl mx-auto">
          <div className="glass-strong rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-1">Krisha Shah</h3>
              <p className="text-sm text-muted-foreground mb-6">MERN & AI Automation Developer</p>
              <a href="mailto:krishashah311@gmail.com" className="flex items-center gap-3 text-sm hover:text-primary transition group">
                <span className="size-10 rounded-xl bg-primary/15 text-primary grid place-items-center group-hover:scale-110 transition">
                  <Mail className="size-4" />
                </span>
                krishashah311@gmail.com
              </a>
            </div>
            <div className="mt-8 flex gap-3">
              <a href="https://github.com/krishashah03" target="_blank" rel="noreferrer" className="size-11 grid place-items-center rounded-xl glass hover:bg-primary hover:text-primary-foreground transition" aria-label="GitHub">
                <Github className="size-5" />
              </a>
              <a href="https://www.linkedin.com/in/krisha-shah-b90961374/" target="_blank" rel="noreferrer" className="size-11 grid place-items-center rounded-xl glass hover:bg-primary hover:text-primary-foreground transition" aria-label="LinkedIn">
                <Linkedin className="size-5" />
              </a>
              <a href="mailto:krishashah311@gmail.com" className="size-11 grid place-items-center rounded-xl glass hover:bg-primary hover:text-primary-foreground transition" aria-label="Email">
                <Mail className="size-5" />
              </a>
            </div>
          </div>

          <form onSubmit={onSubmit} className="glass-strong rounded-3xl p-7 space-y-4">
            <div>
              <label className="text-xs font-mono text-muted-foreground uppercase">Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-muted-foreground uppercase">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-muted-foreground uppercase">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition glow-primary"
            >
              {sent ? "Opening your mail client..." : "Send Message"}
              <Send className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Krisha Shah. Crafted with care.</div>
        <div className="font-mono">Built with React · Tailwind · Lovable</div>
      </div>
    </footer>
  );
}
