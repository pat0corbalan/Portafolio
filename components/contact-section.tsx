import { ContactForm } from "./contact-form"
import { Mail } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 relative z-10">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <p className="text-[color:var(--terminal-green)] font-mono text-sm mb-2">{"// Get In Touch"}</p>
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-8 h-8 text-[color:var(--neon-cyan)]" />
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              <span className="text-[color:var(--code-purple)]">contact</span>
              <span className="text-muted-foreground">()</span>
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él. Completa el formulario y te responderé lo
            antes posible.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
