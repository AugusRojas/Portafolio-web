interface TechStackProps {
  language: "en" | "es"
}

const translations = {
  en: {
    title: "Tech Stack",
    categories: [
      {
        name: "Automation & Integration",
        technologies: ["N8n", "Chatwoot", "Evolution API", "Meta Developers"],
      },
      {
        name: "Backend & Database",
        technologies: ["Supabase", "SQL", "SQL Server", "Python", "FastAPI"],
      },
      {
        name: "Frontend",
        technologies: ["JavaScript", "HTML", "CSS", "Tailwind CSS"],
      },
      {
        name: "Data Science",
        technologies: ["NumPy", "Matplotlib", "Pandas"],
      },
    ],
  },
  es: {
    title: "Stack Tecnológico",
    categories: [
      {
        name: "Automatización e Integración",
        technologies: ["N8n", "Chatwoot", "Evolution API", "Meta Developers"],
      },
      {
        name: "Backend y Base de Datos",
        technologies: ["Supabase", "SQL", "SQL Server", "Python", "FastAPI"],
      },
      {
        name: "Frontend",
        technologies: ["JavaScript", "HTML", "CSS", "Tailwind CSS"],
      },
      {
        name: "Ciencia de Datos",
        technologies: ["NumPy", "Matplotlib", "Pandas"],
      },
    ],
  },
}

export function TechStack({ language }: TechStackProps) {
  const t = translations[language]

  return (
    <section id="tech" className="container px-4 md:px-6 py-24 border-t border-border/40">
      <div className="max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">{t.title}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {t.categories.map((category, index) => (
            <div key={index}>
              <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
