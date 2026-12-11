import type { CSSProperties } from "react"
import { Code2, ExternalLink, MessageSquare } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  link: string
  accentColor?: string
}

export function ProjectCard({
  title,
  description,
  technologies,
  link,
  accentColor = "var(--primary)",
}: ProjectCardProps) {
  const isInternalLink = link.startsWith("#")

  const cardStyle = {
    "--accent-color": accentColor,
  } as CSSProperties

  const buttonStyle = {
    "--btn-hover-bg": accentColor,
  } as CSSProperties

  return (
    <div
      style={cardStyle}
      className="bg-card rounded-lg p-6 border border-border hover:border-[color:var(--accent-color)] transition-all duration-200 flex flex-col h-full group relative overflow-hidden"
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[color:var(--accent-color)] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      <div className="flex items-center gap-2 mb-3">
        <Code2
          aria-hidden="true"
          className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity duration-200 shrink-0"
          style={{ color: accentColor }}
        />
        <h3 className="text-xl font-bold text-balance">{title}</h3>
      </div>

      <p className="text-muted-foreground leading-relaxed mb-4 flex-grow">{description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 text-xs font-mono font-medium rounded-full bg-secondary border transition-colors duration-200"
            style={{
              borderColor: accentColor,
              color: accentColor,
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      <Button
        asChild
        variant="outline"
        style={buttonStyle}
        className="w-full group/btn hover:text-black bg-transparent transition-all duration-200"
      >
        {isInternalLink ? (
          <Link href={link} className="hover:bg-[color:var(--btn-hover-bg)] font-mono">
            Solicitar Demo
            <MessageSquare className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
          </Link>
        ) : (
          <Link
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-[color:var(--btn-hover-bg)] font-mono"
          >
            Ver Proyecto
            <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
          </Link>
        )}
      </Button>
    </div>
  )
}