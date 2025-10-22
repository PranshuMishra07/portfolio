export default function Hero() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="space-y-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Pranshu Mishra
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-4">
            Senior Web & Mobile Developer
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed text-balance">
            Building high-performance, secure, and accessible applications with 7+ years of experience. Specialized in
            React, Next.js, React Native, and modern web technologies.
          </p>
        </div>

        <div className="pt-8 space-y-4">
          <p className="text-base text-foreground/80 leading-relaxed">
            I craft digital experiences that are not only visually compelling but also meticulously engineered for
            performance, security, and accessibility. My passion lies at the intersection of design and development,
            where thoughtful architecture meets user-centric design.
          </p>
          <p className="text-base text-foreground/80 leading-relaxed">
            Currently focused on building scalable frontend systems, optimizing web performance, and advocating for
            accessible design practices across teams.
          </p>
        </div>

        <div className="pt-8 flex gap-4 flex-wrap">
          <a
            href="#projects"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  )
}
