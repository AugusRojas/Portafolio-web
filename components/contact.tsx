"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Loader2 } from "lucide-react"

interface ContactProps {
  language: "en" | "es"
}

const translations = {
  en: {
    title: "Get In Touch",
    subtitle: "Have a project in mind or just want to chat? Send me a message.",
    namePlaceholder: "Your Name",
    emailPlaceholder: "your.email@example.com",
    messagePlaceholder: "Your message...",
    sendButton: "Send Message",
    sending: "Sending...",
    successMessage: "Message sent successfully! I'll get back to you soon.",
    errorMessage: "Failed to send message. Please try again.",
  },
  es: {
    title: "Contacto",
    subtitle: "¿Tienes un proyecto en mente o solo quieres conversar? Envíame un mensaje.",
    namePlaceholder: "Tu Nombre",
    emailPlaceholder: "tu.email@ejemplo.com",
    messagePlaceholder: "Tu mensaje...",
    sendButton: "Enviar Mensaje",
    sending: "Enviando...",
    successMessage: "¡Mensaje enviado con éxito! Te responderé pronto.",
    errorMessage: "Error al enviar el mensaje. Por favor intenta de nuevo.",
  },
}

export function Contact({ language }: ContactProps) {
  const t = translations[language]
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus("success")
        setFormData({ name: "", email: "", message: "" })
        setTimeout(() => setStatus("idle"), 5000)
      } else {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 5000)
      }
    } catch (error) {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 5000)
    }
  }

  return (
    <section id="contact" className="container px-4 md:px-6 py-24 border-t border-border/40">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <Mail className="h-8 w-8" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.title}</h2>
        </div>
        <p className="text-lg text-muted-foreground mb-12 leading-relaxed">{t.subtitle}</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Input
              type="text"
              placeholder={t.namePlaceholder}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full"
            />
          </div>
          <div>
            <Input
              type="email"
              placeholder={t.emailPlaceholder}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full"
            />
          </div>
          <div>
            <Textarea
              placeholder={t.messagePlaceholder}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              className="w-full min-h-[150px]"
            />
          </div>
          <Button type="submit" disabled={status === "loading"} className="w-full md:w-auto">
            {status === "loading" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t.sending}
              </>
            ) : (
              t.sendButton
            )}
          </Button>
          {status === "success" && <p className="text-sm text-green-600">{t.successMessage}</p>}
          {status === "error" && <p className="text-sm text-destructive">{t.errorMessage}</p>}
        </form>
      </div>
    </section>
  )
}
