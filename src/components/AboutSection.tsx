import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Code2, Lightbulb, Rocket, GraduationCap } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", desc: "Writing maintainable, efficient, and scalable code" },
  { icon: Lightbulb, label: "Problem Solver", desc: "Breaking down complex challenges into elegant solutions" },
  { icon: Rocket, label: "Fast Learner", desc: "Adapting to new technologies and frameworks quickly" },
  { icon: GraduationCap, label: "Team Player", desc: "Collaborating effectively in diverse team environments" },
];

const AboutSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="about" className="section-padding bg-background">
      <div ref={ref} className="container max-w-7xl mx-auto scroll-reveal px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            About <span className="text-muted-foreground">Me</span>
          </h2>
          <div className="w-20 h-1 bg-white rounded-full mb-8" />

          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            I am <strong className="text-white">Mohamed Asif S</strong>, a motivated Computer Science Engineering student at 
            <strong className="text-white"> Sri Eshwar College of Engineering (2024–2028)</strong>, passionate about software development, problem solving, and building impactful applications.
          </p>

          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            My journey in technology is driven by a deep curiosity to understand how things work and a commitment to creating solutions that make a difference. I enjoy working on real-world projects that challenge me to think critically and continuously improve my technical skills.
          </p>

          <p className="text-muted-foreground text-lg leading-relaxed">
            As an aspiring <strong className="text-white">Full Stack Developer</strong> and <strong className="text-white">AI/ML enthusiast</strong>, 
            I'm constantly exploring new technologies and methodologies to stay at the forefront of the ever-evolving tech landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-white/40 transition-all duration-300 p-8 hover-lift"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors duration-300 group-hover:scale-110 transform">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-3 group-hover:text-white transition-colors">
                  {label}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
