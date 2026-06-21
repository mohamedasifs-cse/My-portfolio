import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Patient Appointment & Medical History Management",
    description:
      "A full-stack MERN application to manage patient appointments and maintain secure medical history records with authentication and REST APIs.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/mohamedasifs-cse/Patient-Appoinment-and-Medical-History-Management",
  },
  {
    title: "E-Commerce Website",
    description:
      "A responsive e-commerce platform with product listing, cart functionality, and user-friendly UI built with modern web technologies.",
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/mohamedasifs-cse",
  },
  {
    title: "Parking Management System",
    description:
      "A smart system to manage vehicle parking efficiently with real-time slot tracking and automation features.",
    tech: ["Java", "MySQL", "JDBC"],
    github: "https://github.com/mohamedasifs-cse",
  },
  {
    title: "Virtual Art Gallery",
    description:
      "An interactive web-based gallery to showcase digital artworks with a visually immersive user experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/mohamedasifs-cse/virtual-art-gallery",
  },
];

const ProjectsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="section-padding">
      <div ref={ref} className="container max-w-5xl mx-auto scroll-reveal">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          My <span className="text-gradient">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-primary rounded-full mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass rounded-xl p-6 flex flex-col hover:border-primary/30 transition-all duration-300 group"
            >
              <h3 className="text-lg font-heading font-semibold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={16} />
                View on GitHub
                <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
