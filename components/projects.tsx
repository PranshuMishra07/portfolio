const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "High-performance e-commerce platform serving 100k+ monthly users with optimized checkout flow and real-time inventory management.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    highlights: ["50% faster page load", "Accessibility WCAG 2.1 AA", "Mobile-first design"],
    demoUrl: "#",
    sourceUrl: "#",
  },
  {
    title: "Mobile Banking App",
    description:
      "Secure React Native banking application with biometric authentication, real-time notifications, and offline-first architecture.",
    technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
    highlights: ["Bank-grade security", "4.8★ app store rating", "Offline support"],
    demoUrl: "#",
    sourceUrl: "#",
  },
  {
    title: "Design System",
    description:
      "Comprehensive component library and design system used across 15+ internal products, improving development velocity by 40%.",
    technologies: ["React", "TypeScript", "Storybook", "Tailwind CSS"],
    highlights: ["150+ components", "Full accessibility", "Comprehensive docs"],
    demoUrl: "#",
    sourceUrl: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time analytics dashboard processing 1M+ events daily with interactive visualizations and custom reporting.",
    technologies: ["Next.js", "React Query", "D3.js", "WebSockets"],
    highlights: ["Real-time updates", "Custom reports", "Data export"],
    demoUrl: "#",
    sourceUrl: "#",
  },
]

export default function Projects() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="space-y-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground">
            Selected work showcasing expertise in performance, accessibility, and security
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-foreground/70">
                      <span className="text-primary mt-1">✓</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <a
                    href={project.demoUrl}
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:opacity-90 transition-opacity text-center"
                  >
                    View Demo
                  </a>
                  <a
                    href={project.sourceUrl}
                    className="flex-1 px-4 py-2 border border-border rounded text-sm font-medium hover:bg-muted transition-colors text-center"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
