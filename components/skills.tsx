import { Zap, Users, Clock, TrendingUp } from "lucide-react"

interface SkillsProps {
  language: "en" | "es"
}

const translations = {
  en: {
    title: "Skills",
    skills: [
      {
        icon: TrendingUp,
        title: "Quick Learner",
        description: "Rapidly adapts to new technologies and frameworks, staying current with industry trends.",
      },
      {
        icon: Users,
        title: "Team Player",
        description: "Collaborates effectively with cross-functional teams to deliver quality solutions.",
      },
      {
        icon: Clock,
        title: "Punctual & Reliable",
        description: "Consistently meets deadlines and maintains clear communication throughout projects.",
      },
      {
        icon: Zap,
        title: "Proactive Mindset",
        description: "Takes initiative to identify problems and implement solutions before they escalate.",
      },
    ],
  },
  es: {
    title: "Habilidades",
    skills: [
      {
        icon: TrendingUp,
        title: "Aprendizaje Rápido",
        description:
          "Me adapto rápidamente a nuevas tecnologías y frameworks, manteniéndome actualizado con las tendencias de la industria.",
      },
      {
        icon: Users,
        title: "Trabajo en Equipo",
        description: "Colaboro efectivamente con equipos multifuncionales para entregar soluciones de calidad.",
      },
      {
        icon: Clock,
        title: "Puntual y Confiable",
        description: "Cumplo consistentemente con los plazos y mantengo una comunicación clara durante los proyectos.",
      },
      {
        icon: Zap,
        title: "Mentalidad Proactiva",
        description: "Tomo la iniciativa para identificar problemas e implementar soluciones antes de que escalen.",
      },
    ],
  },
}

export function Skills({ language }: SkillsProps) {
  const t = translations[language]

  return (
    <section id="skills" className="container px-4 md:px-6 py-24 border-t border-border/40">
      <div className="max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">{t.title}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {t.skills.map((skill, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center">
                  <skill.icon className="h-6 w-6 text-accent-foreground" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{skill.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{skill.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
