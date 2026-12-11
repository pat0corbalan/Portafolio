"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send } from "lucide-react"

// 1. Importar EmailJS
import emailjs from "@emailjs/browser"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  // 2. Función para enviar datos a EmailJS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = await emailjs.send(
        "service_g1r3xtn",      // Reemplaza esto
        "template_2ax7m2c",     // Reemplaza esto
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "Bg9HE1u3EX2V-f5Ap"       // Reemplaza esto
      )

      console.log("Email enviado:", result.text)
      setSubmitStatus("success")
      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      console.error("Error al enviar email:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus("idle"), 3000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="font-mono text-[color:var(--neon-cyan)]">
          {"> "}nombre
        </Label>
        <Input
          id="name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={handleChange}
          className="bg-card border-border focus:border-[color:var(--terminal-green)] transition-colors duration-200"
          placeholder="Tu nombre completo"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="font-mono text-[color:var(--neon-cyan)]">
          {"> "}email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="bg-card border-border focus:border-[color:var(--code-purple)] transition-colors duration-200"
          placeholder="tu@email.com"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="font-mono text-[color:var(--neon-cyan)]">
          {"> "}mensaje
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          className="bg-card border-border focus:border-[color:var(--warning-orange)] min-h-[150px] resize-none transition-colors duration-200"
          placeholder="Cuéntame sobre tu proyecto..."
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-[color:var(--terminal-green)] to-[color:var(--neon-cyan)] hover:from-[color:var(--neon-cyan)] hover:to-[color:var(--code-purple)] text-black font-semibold transition-all duration-300 group"
      >
        {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
        <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
      </Button>

      {submitStatus === "success" && (
        <p className="text-[color:var(--terminal-green)] text-center text-sm font-mono terminal-glow">
          {"> "}¡Mensaje enviado con éxito! Te responderé pronto.
        </p>
      )}

      {submitStatus === "error" && (
        <p className="text-red-500 text-center text-sm font-mono terminal-glow">
          {"> "}Hubo un error al enviar. Intenta más tarde.
        </p>
      )}
    </form>
  )
}
