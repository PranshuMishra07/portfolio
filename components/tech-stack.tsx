const technologies = [
  { category: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Query"] },
  { category: "Mobile", skills: ["React Native", "Expo", "Native Modules", "Redux"] },
  { category: "Backend", skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"] },
  { category: "Tools & DevOps", skills: ["Git", "Docker", "Vercel", "AWS", "CI/CD", "Webpack"] },
  {
    category: "Specializations",
    skills: ["Performance Optimization", "Web Accessibility (WCAG)", "Security Best Practices", "SEO"],
  },
]

export default function TechStack() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="space-y-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Tech Stack & Skills</h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive toolkit built over 7+ years of professional development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {technologies.map((tech) => (
            <div key={tech.category} className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">{tech.category}</h3>
              <div className="flex flex-wrap gap-2">
                {tech.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
