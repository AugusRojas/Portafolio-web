import { Linkedin, Instagram, Mail } from "lucide-react"

interface HeroProps {
  language: "en" | "es"
}

const translations = {
  en: {
    greeting: "Hello, I'm",
    name: "Carlos Augusto Rojas",
    title: "Software Developer",
    description:
      "Crafting digital solutions with expertise in POS systems, automation, and web applications. Building polished software that combines robust engineering with elegant user experiences.",
  },
  es: {
    greeting: "Hola, soy",
    name: "Carlos Augusto Rojas",
    title: "Desarrollador de Software",
    description:
      "Creando soluciones digitales con experiencia en sistemas POS, automatización y aplicaciones web. Construyendo software pulido que combina ingeniería robusta con experiencias de usuario elegantes.",
  },
}

export function Hero({ language }: HeroProps) {
  const t = translations[language]

  return (
    <section id="hero" className="container px-4 md:px-6 py-24 md:py-32">
      <div className="max-w-4xl">
        <p className="text-sm text-muted-foreground mb-4">{t.greeting}</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">{t.name}</h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8">{t.title}</p>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-2xl">{t.description}</p>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/rojas-carlos-augusto/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://www.instagram.com/augus_rojas17/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
