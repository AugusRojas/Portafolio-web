import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink } from "lucide-react"

interface ProjectsProps {
  language: "en" | "es"
}

const translations = {
  en: {
    title: "Projects",
    viewProject: "View Project",
    projects: [
      {
        title: "POS System - Despensa 1112",
        description:
          "Complete web-based POS system with analytics, cash register closures, inventory management, and real-time reporting.",
        tags: ["Web App", "Analytics", "SQL"],
        link: "https://github.com/AugusRojas/PolirubroNuevo",
        type: "github" as const,
      },
      {
        title: "Weather Application",
        description:
          "Real-time weather application using external API integration. Features current conditions, forecasts, and location-based weather data.",
        tags: ["React", "API", "Netlify"],
        link: "https://proyectoclimaapi.netlify.app/",
        type: "external" as const,
      },
      {
        title: "Python Projects",
        description:
          "Collection of Python projects including data analysis with NumPy, Pandas, and Matplotlib. Demonstrates scripting and automation capabilities.",
        tags: ["Python", "Data Analysis", "Scripts"],
        link: "https://github.com/AugusRojas/Python",
        type: "github" as const,
      },
    ],
  },
  es: {
    title: "Proyectos",
    viewProject: "Ver Proyecto",
    projects: [
      {
        title: "Sistema POS - Despensa 1112",
        description:
          "Sistema POS web completo con analíticas, cierres de caja, gestión de inventario e informes en tiempo real.",
        tags: ["Aplicación Web", "Analíticas", "SQL"],
        link: "https://github.com/AugusRojas/PolirubroNuevo",
        type: "github" as const,
      },
      {
        title: "Aplicación del Clima",
        description:
          "Aplicación del clima en tiempo real usando integración con API externa. Incluye condiciones actuales, pronósticos y datos por ubicación.",
        tags: ["React", "API", "Netlify"],
        link: "https://proyectoclimaapi.netlify.app/",
        type: "external" as const,
      },
      {
        title: "Proyectos en Python",
        description:
          "Colección de proyectos en Python incluyendo análisis de datos con NumPy, Pandas y Matplotlib. Demuestra capacidades de scripting y automatización.",
        tags: ["Python", "Análisis de Datos", "Scripts"],
        link: "https://github.com/AugusRojas/Python",
        type: "github" as const,
      },
    ],
  },
}

export function Projects({ language }: ProjectsProps) {
  const t = translations[language]

  return (
    <section id="projects" className="container px-4 md:px-6 py-24 border-t border-border/40">
      <div className="max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">{t.title}</h2>
        <div className="space-y-6">
          {t.projects.map((project, index) => (
            <Card key={index} className="group p-6 hover:border-foreground/20 transition-colors">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-semibold group-hover:text-accent-foreground transition-colors">
                  {project.title}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="text-xs px-3 py-1 rounded-full bg-accent text-accent-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <Button asChild variant="outline" size="sm" className="gap-2 bg-transparent">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.type === "github" ? <Github className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                  {t.viewProject}
                </a>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
