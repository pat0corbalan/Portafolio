import type { CSSProperties } from "react"
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiDjango,
  SiFlask,
  SiReact,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
} from "react-icons/si"

interface SkillItem {
  name: string
  icon: typeof SiPython
  color: string
}

const skills: SkillItem[] = [
  { name: "Next.js", icon: SiNextdotjs, color: "var(--foreground)" },
  { name: "React", icon: SiReact, color: "var(--neon-cyan)" },
  { name: "TypeScript", icon: SiTypescript, color: "var(--neon-cyan)" },
  { name: "JavaScript", icon: SiJavascript, color: "var(--highlight-yellow)" },
  { name: "Node.js", icon: SiNodedotjs, color: "var(--terminal-green)" },
  { name: "Python", icon: SiPython, color: "var(--terminal-green)" },
  { name: "Django", icon: SiDjango, color: "var(--terminal-green)" },
  { name: "Flask", icon: SiFlask, color: "var(--muted-foreground)" },
  { name: "MongoDB", icon: SiMongodb, color: "var(--terminal-green)" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "var(--neon-cyan)" },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-[color:var(--terminal-green)] font-mono text-sm mb-2">
            {"// Skills & Technologies"}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-balance font-mono">
            <span className="text-[color:var(--neon-cyan)]">const</span>{" "}
            <span className="text-[color:var(--code-purple)]">skills</span>{" "}
            <span className="text-muted-foreground">=</span>{" "}
            <span className="text-[color:var(--warning-orange)]">[</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon
            const cardStyle = {
              "--skill-color": skill.color,
            } as CSSProperties

            return (
              <div
                key={skill.name}
                style={cardStyle}
                className="flex flex-col items-center justify-center gap-3 p-6 rounded-lg bg-card hover:bg-secondary transition-all duration-200 group border border-border hover:border-[color:var(--primary)] relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-200 bg-[color:var(--skill-color)]" />
                <Icon
                  aria-hidden="true"
                  className="w-12 h-12 group-hover:scale-110 transition-transform duration-200 relative z-10"
                  style={{ color: skill.color }}
                />
                <span className="text-sm font-mono font-medium text-center relative z-10">
                  {skill.name}
                </span>
              </div>
            )
          })}
        </div>

        <p className="text-3xl md:text-4xl font-mono font-bold mt-12 text-[color:var(--warning-orange)]">
          {"];"}
        </p>
      </div>
    </section>
  )
}