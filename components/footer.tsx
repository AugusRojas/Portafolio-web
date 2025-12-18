"use client"

import { Linkedin, Instagram, Mail, Phone } from "lucide-react"

interface FooterProps {
  language: "en" | "es"
}

const translations = {
  en: {
    contact: "Contact Information",
    rights: "All rights reserved.",
  },
  es: {
    contact: "Información de Contacto",
    rights: "Todos los derechos reservados.",
  },
}

export function Footer({ language }: FooterProps) {
  const t = translations[language]

  const handleGmailClick = () => {
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=augus32132@gmail.com", "_blank")
  }

  return (
    <footer className="border-t border-border/40 bg-muted/50">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.contact}</h3>
            <div className="space-y-3">
              <button
                onClick={handleGmailClick}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                <Mail className="h-4 w-4" />
                <span className="text-sm">augus32132@gmail.com</span>
              </button>

              <a
                href="https://wa.me/5493816338435"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span className="text-sm">+54 9 381 633-8435</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Social</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/rojas-carlos-augusto/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-secondary/80 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href="https://www.instagram.com/augus_rojas17/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-secondary/80 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>

            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Carlos Augusto Rojas. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
