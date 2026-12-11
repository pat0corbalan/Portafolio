import { ArrowDown, Github, Linkedin, Mail, Terminal } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
      <div className="max-w-4xl w-full">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-4 font-mono text-sm mb-4">
            <div className="flex items-center gap-2 text-primary">
              <Terminal className="w-5 h-5" />
              <span className="terminal-glow">~/portfolio</span>
            </div>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/80 border border-[color:var(--terminal-green)]/40 text-xs text-[color:var(--terminal-green)]">
              <span className="w-2 h-2 rounded-full bg-[color:var(--terminal-green)] animate-pulse" />
              Disponible para trabajo remoto
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-balance">
            <span className="bg-gradient-to-r from-[color:var(--terminal-green)] via-[color:var(--neon-cyan)] to-[color:var(--code-purple)] bg-clip-text text-transparent terminal-glow">
              Patricio Corbalán
            </span>
          </h1>

          <p className="text-xl md:text-2xl font-mono">
            <span className="text-[color:var(--neon-cyan)]">{"<"}</span>
            <span className="text-[color:var(--warning-orange)]">Desarrollador</span>{" "}
            <span className="text-[color:var(--code-purple)]">Full-Stack</span>
            <span className="text-[color:var(--neon-cyan)]">{" />"}</span>
          </p>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Diseño y desarrollo aplicaciones web y sistemas de gestión en producción con{" "}
            <span className="text-[color:var(--neon-cyan)] font-semibold">Next.js</span>,{" "}
            <span className="text-[color:var(--highlight-yellow)] font-semibold">TypeScript</span>,{" "}
            <span className="text-[color:var(--terminal-green)] font-semibold">Node.js</span> y{" "}
            <span className="text-[color:var(--terminal-green)] font-semibold">Python</span>, enfocados en resolver
            procesos operativos y comerciales reales.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[color:var(--terminal-green)] text-black font-mono font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Ver Proyectos
              <ArrowDown className="w-4 h-4" />
            </Link>

            <Link
              href="https://github.com/pat0corbalan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-secondary hover:bg-[color:var(--code-purple)] hover:text-white transition-all duration-200 border border-border hover:border-[color:var(--code-purple)] neon-border"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </Link>

            <Link
              href="https://www.linkedin.com/in/patriciocorbalan/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-secondary hover:bg-[color:var(--neon-cyan)] hover:text-black transition-all duration-200 border border-border hover:border-[color:var(--neon-cyan)] neon-border"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </Link>

            <a
              href="mailto:patocorbalan99@gmail.com"
              className="p-3 rounded-lg bg-secondary hover:bg-[color:var(--warning-orange)] hover:text-black transition-all duration-200 border border-border hover:border-[color:var(--warning-orange)] neon-border"
              aria-label="Enviar correo electrónico"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}