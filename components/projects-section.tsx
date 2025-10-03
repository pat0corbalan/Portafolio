import { ProjectCard } from "./project-card"

const projects = [
  {
    title: "Locura y Realidad",
    description:
      "Sistema para una agencia de tours de viajes. Permite recibir pedidos por WhatsApp, incluye panel de administración, control de stock y gestión de reservas.",
    technologies: ["Next.js", "MongoDB", "Javascript"],
    link: "https://locura-realidad.vercel.app/",
    accentColor: "var(--terminal-green)",
  },
  {
    title: "Control de Stock",
    description:
      "Sistema de gestión de inventario. Módulos de entradas/salidas, reportes, usuarios y control de acceso.",
    technologies: ["Next.js", "PostgreSQL", "Typescript"],
    link: "https://pcstock-blond.vercel.app/",
    accentColor: "var(--neon-cyan)",
  },
  {
  title: "Sistema Penitenciario Provincial",
  description:
    "Aplicación integral para la gestión de un sistema penitenciario. Permite administrar internos, personal, turnos, historial médico, traslados y visitas. Por razones de confidencialidad, no se puede mostrar públicamente.",
  technologies: ["Next.js", "Typesript", "MongoDB"],
  link: "#",
  accentColor: "var(--code-purple)",
}
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 bg-card/30 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-[color:var(--terminal-green)] font-mono text-sm mb-2">{"// Featured Projects"}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            <span className="text-[color:var(--neon-cyan)]">const</span>{" "}
            <span className="text-[color:var(--code-purple)]">projects</span>{" "}
            <span className="text-muted-foreground">=</span>{" "}
            <span className="text-[color:var(--warning-orange)]">{"{"}</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
        <p className="text-3xl md:text-4xl font-bold mt-12 text-[color:var(--warning-orange)]">{"};"}</p>
      </div>
    </section>
  )
}
