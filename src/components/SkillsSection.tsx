import { useScrollReveal } from "@/hooks/useScrollReveal";

const skills = [
  { name: "Java", level: 75 },
  { name: "Data Structures & Algorithms", level: 70 },
  { name: "Problem Solving", level: 80 },
  { name: "Web Development (MERN)", level: 60 },
  { name: "Git & GitHub", level: 70 },
  { name: "HTML / CSS / JS", level: 65 },
];

const SkillsSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="section-padding">
      <div ref={ref} className="container max-w-5xl mx-auto scroll-reveal">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          My <span className="text-gradient">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-primary rounded-full mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div key={skill.name} className="glass rounded-xl p-5">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className="text-xs text-primary">{skill.level}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-gradient-primary transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
