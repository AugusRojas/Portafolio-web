"use client"

import { Button } from "@/components/ui/button"
import { Languages, Moon, Sun } from "lucide-react"

interface HeaderProps {
  language: "en" | "es"
  setLanguage: (lang: "en" | "es") => void
  theme: "light" | "dark"
  toggleTheme: () => void
}

const translations = {
  en: {
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    tech: "Tech Stack",
    contact: "Contact",
  },
  es: {
    projects: "Proyectos",
    experience: "Experiencia",
    skills: "Habilidades",
    tech: "Tecnologías",
    contact: "Contacto",
  },
}

export function Header({ language, setLanguage, theme, toggleTheme }: HeaderProps) {
  const t = translations[language]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-6 md:gap-8">
          <button
            onClick={() => scrollToSection("hero")}
            className="text-xl font-bold tracking-tight hover:text-accent-foreground transition-colors"
          >
            {"CR"}
          </button>
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("projects")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.projects}
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.experience}
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.skills}
            </button>
            <button
              onClick={() => scrollToSection("tech")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.tech}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.contact}
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={toggleTheme} className="gap-2" aria-label="Toggle theme">
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === "en" ? "es" : "en")}
            className="gap-2"
          >
            <Languages className="h-4 w-4" />
            <span className="text-sm font-medium">{language === "en" ? "ES" : "EN"}</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
