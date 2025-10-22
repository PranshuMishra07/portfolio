"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/sidebar";
import Hero from "@/components/hero";
import TechStack from "@/components/tech-stack";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Contact from "@/components/contact";
import ThemeToggle from "@/components/theme-toggle";

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6, rootMargin: "-20% 0px -20% 0px" }
    );

    const sections = document.querySelectorAll(
      '[id^="about"], [id^="skills"], [id^="projects"], [id^="experience"], [id^="contact"]'
    );
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground transition-colors duration-300">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="flex-1 ml-64 overflow-y-auto overflow-x-hidden">
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>

        <section
          id="about"
          className="min-h-screen flex items-center justify-center px-4 md:px-8 py-20 md:py-0"
        >
          <Hero />
        </section>

        <section
          id="skills"
          className="min-h-screen flex items-center justify-center px-4 md:px-8 py-20"
        >
          <TechStack />
        </section>

        <section
          id="projects"
          className="min-h-screen flex items-center justify-center px-4 md:px-8 py-20"
        >
          <Projects />
        </section>

        <section
          id="experience"
          className="min-h-screen flex items-center justify-center px-4 md:px-8 py-20"
        >
          <Experience />
        </section>

        <section
          id="contact"
          className="min-h-screen flex items-center justify-center px-4 md:px-8 py-20"
        >
          <Contact />
        </section>
      </main>
    </div>
  );
}
