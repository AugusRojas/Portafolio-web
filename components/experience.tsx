interface ExperienceProps {
  language: "en" | "es"
}

const translations = {
  en: {
    title: "Experience",
    experiences: [
      {
        company: "Waichatt",
        period: "2024 - 2025",
        description:
          "Developed WhatsApp automation solutions using N8n, Supabase, Chatwoot, Evolution API, and Meta Developers. Implemented complex workflows for customer engagement and business automation.",
        technologies: ["N8n", "Supabase", "Chatwoot", "Evolution API", "Meta API"],
      },
      {
        company: "Arlequín",
        period: "2023 - 2024",
        description:
          "Built and maintained point-of-sale and sales management systems. Focused on improving transaction efficiency and inventory tracking.",
        technologies: ["JavaScript", "SQL", "Web Development"],
      },
    ],
  },
  es: {
    title: "Experiencia",
    experiences: [
      {
        company: "Waichatt",
        period: "2024 - 2025",
        description:
          "Desarrollé soluciones de automatización de WhatsApp usando N8n, Supabase, Chatwoot, Evolution API y Meta Developers. Implementé flujos de trabajo complejos para la interacción con clientes y automatización empresarial.",
        technologies: ["N8n", "Supabase", "Chatwoot", "Evolution API", "Meta API"],
      },
      {
        company: "Arlequín",
        period: "2023 - 2024",
        description:
          "Construí y mantuve sistemas de punto de venta y gestión de ventas. Me enfoqué en mejorar la eficiencia de las transacciones y el seguimiento de inventario.",
        technologies: ["JavaScript", "SQL", "Desarrollo Web"],
      },
    ],
  },
}

export function Experience({ language }: ExperienceProps) {
  const t = translations[language]

  return (
    <section id="experience" className="container px-4 md:px-6 py-24 border-t border-border/40">
      <div className="max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">{t.title}</h2>
        <div className="space-y-12">
          {t.experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 border-l-2 border-border">
              <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-foreground" />
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                <h3 className="text-xl font-semibold">{exp.company}</h3>
                <span className="text-sm text-muted-foreground">{exp.period}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-xs px-3 py-1 rounded-full border border-border text-muted-foreground"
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
