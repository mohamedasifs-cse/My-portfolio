import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Patient Appointment & Medical History Management",
    description:
      "A full-stack MERN application with JWT-based authentication, RESTful APIs for managing patient details, medical history, prescriptions, and appointments. Features secure handling of sensitive health data with category-wise record organization and real-time updates.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/mohamedasifs-cse/Patient-Appoinment-and-Medical-History-Management",
    featured: true,
  },
  {
    title: "EV Super Agent OS",
    description:
      "An advanced multi-agent operating system designed for Electric Vehicle (EV) ecosystems, featuring intelligent agent orchestration, real-time vehicle monitoring, automated decision-making, and decentralized simulation.",
    tech: ["Python", "AI Agents", "React", "Node.js", "FastAPI"],
    github: "https://github.com/mohamedasifs-cse/Agent-verse",
    featured: true,
  },
  {
    title: "E-commerce Platform",
    description:
      "Full-stack E-commerce application with JWT-based authentication, RESTful APIs, secure product and order management, and responsive React UI with role-based access control for admins and customers.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/mohamedasifs-cse",
    featured: true,
  },
  {
    title: "Virtual Art Gallery",
    description:
      "Full-stack application using Python, Django, and MongoDB with secure user authentication, RESTful APIs for managing artworks, artists, and exhibitions. Features category-based browsing, search filters, and real-time updates.",
    tech: ["Python", "Django", "MongoDB"],
    github: "https://github.com/mohamedasifs-cse/virtual-art-gallery",
  },
  {
    title: "Smart Course & College Finder",
    description:
      "Intelligent recommendation system helping students find the perfect course and college based on their preferences and academic profile using machine learning algorithms.",
    tech: ["React", "Node.js", "ML", "MongoDB"],
    github: "https://github.com/mohamedasifs-cse",
  },
  {
    title: "Trip Planner Chatbot",
    description:
      "AI-powered conversational chatbot that helps users plan their trips with personalized recommendations and itinerary suggestions using natural language processing.",
    tech: ["Python", "NLP", "React", "API"],
    github: "https://github.com/mohamedasifs-cse",
  },
  {
    title: "Club Membership Management System",
    description:
      "Comprehensive system to manage club memberships, events, payments, and member communications with role-based access control for different user types.",
    tech: ["Java", "Spring Boot", "MySQL", "React"],
    github: "https://github.com/mohamedasifs-cse",
  },
];

const ProjectsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="section-padding bg-background">
      <div ref={ref} className="container max-w-7xl mx-auto scroll-reveal px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Featured <span className="text-muted-foreground">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-white rounded-full mb-6 mx-auto" />
          <p className="text-muted-foreground text-lg">
            A showcase of my recent work, demonstrating expertise across full-stack development, AI/ML, and creative problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-white/40 transition-all duration-300 flex flex-col hover-lift ${
                project.featured ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {project.featured && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white text-xs font-semibold">
                    Featured
                  </span>
                </div>
              )}

              <div className="relative z-10 p-8 flex flex-col flex-1">
                <h3 className="text-xl md:text-2xl font-heading font-bold mb-4 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 flex-1 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1.5 rounded-full bg-white/10 text-white border border-white/20 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors group/link"
                  >
                    <Github size={18} />
                    <span>View Code</span>
                    <ExternalLink size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  </a>
                  {project.demo && (
                    <>
                      <span className="text-border">|</span>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-white hover:underline group/demo"
                      >
                        <span>Live Demo</span>
                        <ArrowRight size={14} className="group-hover/demo:translate-x-1 transition-transform" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/mohamedasifs-cse"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 font-semibold"
          >
            View All Projects on GitHub
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
