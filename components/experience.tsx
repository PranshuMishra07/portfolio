const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "TechCorp Inc.",
    period: "2022 - Present",
    description: "Leading frontend architecture and performance optimization initiatives across the product suite.",
    achievements: [
      "Reduced Core Web Vitals by 45%, improving user engagement by 28%",
      "Architected and launched design system used by 50+ engineers",
      "Mentored 8 junior developers, 3 promoted to mid-level roles",
      "Implemented comprehensive accessibility audit, achieving WCAG 2.1 AA compliance",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "StartupXYZ",
    period: "2020 - 2022",
    description: "Built and scaled mobile and web applications from MVP to production serving 500k+ users.",
    achievements: [
      "Developed React Native app with 4.8★ rating and 100k+ downloads",
      "Implemented real-time features using WebSockets, reducing latency by 60%",
      "Established security best practices, achieving SOC 2 compliance",
      "Optimized database queries, improving API response time by 70%",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Digital Agency Pro",
    period: "2018 - 2020",
    description: "Developed responsive web applications for Fortune 500 clients and innovative startups.",
    achievements: [
      "Delivered 20+ client projects with 100% on-time delivery rate",
      "Pioneered accessibility-first development approach in the team",
      "Built reusable component library reducing development time by 35%",
      "Mentored 2 junior developers in modern React patterns",
    ],
  },
]

export default function Experience() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="space-y-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground">
            7+ years building scalable, performant, and accessible applications
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 pb-8 border-l-2 border-primary/30 last:pb-0">
              <div className="absolute -left-4 top-0 w-6 h-6 bg-primary rounded-full border-4 border-background" />

              <div className="space-y-3">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-primary font-semibold">{exp.company}</p>
                  <p className="text-sm text-muted-foreground">{exp.period}</p>
                </div>

                <p className="text-foreground/80 leading-relaxed">{exp.description}</p>

                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-3 text-foreground/70 text-sm">
                      <span className="text-primary font-bold">→</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
