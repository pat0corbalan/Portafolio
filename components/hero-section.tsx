import { Github, Linkedin, Terminal } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
      <div className="max-w-4xl w-full">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-primary font-mono text-sm mb-4">
            <Terminal className="w-5 h-5" />
            <span className="terminal-glow">~/portfolio</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-balance">
            <span className="bg-gradient-to-r from-[color:var(--terminal-green)] via-[color:var(--neon-cyan)] to-[color:var(--code-purple)] bg-clip-text text-transparent terminal-glow">
              Patricio Corbalan
            </span>
          </h1>
          <p className="text-xl md:text-2xl font-mono">
            <span className="text-[color:var(--neon-cyan)]">{"<"}</span>
            <span className="text-[color:var(--warning-orange)]">Desarrollador</span>{" "}
            <span className="text-[color:var(--code-purple)]">Fullstack</span>
            <span className="text-[color:var(--neon-cyan)]">{" />"}</span>
          </p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Construyo aplicaciones web modernas y escalables con tecnologías de vanguardia. Especializado en desarrollo
            fullstack con <span className="text-[color:var(--terminal-green)] font-semibold">Python</span>,{" "}
            <span className="text-[color:var(--highlight-yellow)] font-semibold">JavaScript</span> y frameworks
            modernos.
          </p>
          <div className="flex gap-4 pt-4">
            <Link
              href="https://github.com/pat0corbalan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-secondary hover:bg-[color:var(--code-purple)] hover:text-white transition-all duration-200 border border-border hover:border-[color:var(--code-purple)] neon-border"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/patriciocorbalan/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-secondary hover:bg-[color:var(--neon-cyan)] hover:text-black transition-all duration-200 border border-border hover:border-[color:var(--neon-cyan)] neon-border"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
