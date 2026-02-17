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
      {
        title: "Conversor-Rag",
        description:
          "Converts legal PDF documents into Markdown format for easier processing and analysis.",
        tags: ["Python", "PDF", "Markdown", "RAG"],
        link: "https://github.com/AugusRojas/-Conversor-Rag",
        type: "github" as const,
      },
      {
        title: "Conversor-PDF",
        description:
          "Converts various file formats into PDF documents quickly and efficiently.",
        tags: ["Python", "PDF", "Converter"],
        link: "https://github.com/AugusRojas/Conversor-PDF",
        type: "github" as const,
      },
      {
        title: "Basic Statistics Analyzer - PDF",
        description:
          "Select an Excel or CSV file and get basic statistics with a clean, easy-to-understand design.",
        tags: ["Python", "Data Science", "Statistics"],
        link: "https://github.com/AugusRojas/-DataCienceApp",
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
      {
        title: "Conversor-Rag",
        description:
          "Convierte documentos PDF jurídicos a formato Markdown para facilitar su procesamiento y análisis.",
        tags: ["Python", "PDF", "Markdown", "RAG"],
        link: "https://github.com/AugusRojas/-Conversor-Rag",
        type: "github" as const,
      },
      {
        title: "Conversor-PDF",
        description:
          "Convierte varios formatos de archivos a documentos PDF de forma rápida y eficiente.",
        tags: ["Python", "PDF", "Conversor"],
        link: "https://github.com/AugusRojas/Conversor-PDF",
        type: "github" as const,
      },
      {
        title: "Analizador de Estadísticas Básicas - PDF",
        description:
          "Selecciona un archivo Excel o CSV y obtiene estadísticas básicas con un diseño limpio y fácil de entender.",
        tags: ["Python", "Ciencia de Datos", "Estadísticas"],
        link: "https://github.com/AugusRojas/-DataCienceApp",
        type: "github" as const,
      },
    ],
  },
}

export function Projects({ language }: ProjectsProps) {
  const t = translations[language]

  return (
    <section id="projects" className="container px-4 md:px-6 py-24 border-t border-border/40">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-center">{t.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.projects.map((project, index) => (
            <Card key={index} className="group p-6 hover:border-foreground/20 transition-colors flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-semibold group-hover:text-accent-foreground transition-colors">
                  {project.title}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>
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
