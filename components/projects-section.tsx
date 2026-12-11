import { ProjectCard } from "./project-card"

interface ProjectItem {
  title: string
  description: string
  technologies: string[]
  link: string
  accentColor: string
}

const projects: ProjectItem[] = [
  {
    title: "Locura y Realidad",
    description:
      "Plataforma web para agencia de tours y eventos. Gestiona reservas con integración directa a WhatsApp, catálogo de merchandising, control de stock y sincronización mediante API REST.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "REST API"],
    link: "https://locura-realidad.vercel.app/",
    accentColor: "var(--terminal-green)",
  },
  {
    title: "Control de Stock & Gestión Comercial",
    description:
      "Sistema integral de inventario y operación comercial. Incluye trazabilidad de entradas y salidas, reportes analíticos, gestión de usuarios y control de acceso basado en roles.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    link: "https://pcstock-blond.vercel.app/",
    accentColor: "var(--neon-cyan)",
  },
  {
    title: "Sistema de Gestión Operativa y Judicial",
    description:
      "Plataforma interna en producción que digitalizó legajos, turnos, traslados y seguimiento judicial, reemplazando flujos manuales. Arquitectura modular con autenticación y permisos granulares (demo privada por confidencialidad).",
    technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth"],
    link: "#contact",
    accentColor: "var(--code-purple)",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 bg-card/30 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-[color:var(--terminal-green)] font-mono text-sm mb-2">
            {"// Featured Projects"}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-balance font-mono">
            <span className="text-[color:var(--neon-cyan)]">const</span>{" "}
            <span className="text-[color:var(--code-purple)]">projects</span>{" "}
            <span className="text-muted-foreground">=</span>{" "}
            <span className="text-[color:var(--warning-orange)]">{"["}</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <p className="text-3xl md:text-4xl font-mono font-bold mt-12 text-[color:var(--warning-orange)]">
          {"];"}
        </p>
      </div>
    </section>
  )
}