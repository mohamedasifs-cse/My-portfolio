import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "MERN Stack Internship",
    company: "Better Tomorrow",
    location: "Remote",
    duration: "Dec 1, 2025 - Dec 19, 2025",
    type: "Internship",
    description: [
      "Built and deployed full-stack MERN applications with AWS integration, developing RESTful APIs, authentication, and database operations",
      "Managed cloud deployment and scalability to deliver secure, production-ready solutions",
      "Created responsive React UIs with modern design patterns and best practices",
      "Worked with AWS EC2 for deployment and AWS S3 for storage solutions",
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS EC2", "AWS S3", "REST APIs", "JWT", "Tailwind CSS"],
  },
];

const ExperienceSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div ref={ref} className="container max-w-7xl mx-auto scroll-reveal px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            <span className="text-primary">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-6" />
          <p className="text-muted-foreground text-lg">
            Professional experience and internships in software development, focusing on full-stack web development and cloud technologies.
          </p>
        </div>

        <div className="relative pl-8 md:pl-12 border-l-2 border-primary/30">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 last:mb-0">
              {/* Timeline dot */}
              <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-primary/20 border-4 border-primary flex items-center justify-center glow">
                <Briefcase size={16} className="text-primary" />
              </div>

              <div className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 p-8 ml-4 md:ml-8 hover-lift">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-heading font-bold mb-1 group-hover:text-primary transition-colors">
                        {exp.title}
                      </h3>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {exp.company}
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs text-primary font-semibold bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                      {exp.type}
                    </span>
                  </div>

                  {/* Meta info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-primary" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-primary" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className="space-y-3 mb-6">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div>
                    <h5 className="text-sm font-semibold text-white mb-3">Skills Acquired:</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
