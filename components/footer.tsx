import { Github, Linkedin, Mail, Terminal } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-4 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[color:var(--terminal-green)]" />
          <p className="text-sm font-mono">
            <span className="text-[color:var(--neon-cyan)]">©</span>{" "}
            <span className="text-muted-foreground">{new Date().getFullYear()}</span>{" "}
            <span className="text-[color:var(--code-purple)]">Patricio Corbalán</span>
            <span className="text-muted-foreground">.</span>
            <span className="text-[color:var(--warning-orange)]">allRightsReserved</span>
            <span className="text-muted-foreground">()</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="https://github.com/pat0corbalan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-[color:var(--code-purple)] transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/patriciocorbalan/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-[color:var(--neon-cyan)] transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </Link>
          <a
            href="mailto:patocorbalan99@gmail.com"
            className="text-muted-foreground hover:text-[color:var(--terminal-green)] transition-colors duration-200"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}