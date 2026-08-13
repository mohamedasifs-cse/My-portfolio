import { useScrollReveal } from "@/hooks/useScrollReveal";

const skillCategories = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Java", level: 85 },
      { name: "JavaScript/TypeScript", level: 80 },
      { name: "Python", level: 75 },
      { name: "C/C++", level: 70 },
    ],
  },
  {
    category: "Web Development",
    skills: [
      { name: "React.js", level: 85 },
      { name: "Node.js & Express", level: 80 },
      { name: "HTML5 & CSS3", level: 90 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    category: "Database & Tools",
    skills: [
      { name: "MongoDB", level: 75 },
      { name: "MySQL", level: 80 },
      { name: "Git & GitHub", level: 85 },
      { name: "REST APIs", level: 80 },
    ],
  },
  {
    category: "Core Competencies",
    skills: [
      { name: "Data Structures & Algorithms", level: 80 },
      { name: "Problem Solving", level: 90 },
      { name: "System Design", level: 70 },
      { name: "Agile Methodology", level: 75 },
    ],
  },
];

const SkillsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div ref={ref} className="container max-w-7xl mx-auto scroll-reveal px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Technical <span className="text-muted-foreground">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-white rounded-full mb-6 mx-auto" />
          <p className="text-muted-foreground text-lg">
            A comprehensive overview of my technical expertise and proficiency levels across various technologies and domains.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.category}
              className="group rounded-2xl bg-card border border-border hover:border-white/40 transition-all duration-300 p-8 hover-lift"
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              <h3 className="text-xl font-heading font-bold mb-6 text-white">
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium text-sm text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-xs font-semibold text-white bg-white/10 border border-white/20 px-2.5 py-1 rounded">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="relative w-full h-2.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-zinc-400 to-white transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${skill.level}%`,
                          boxShadow: "0 0 10px rgba(255, 255, 255, 0.4)"
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Tech Stack */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-heading font-bold mb-8 text-white">
            Also Familiar With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["AWS", "PostgreSQL", "Redux", "Next.js", "GraphQL", "Linux", "Power BI", "Spring Boot","Docker"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 text-sm font-medium hover:bg-white/20 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
