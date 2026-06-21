import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Code2, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", desc: "Writing maintainable, efficient code" },
  { icon: Lightbulb, label: "Problem Solver", desc: "Breaking down complex challenges" },
  { icon: Rocket, label: "Fast Learner", desc: "Adapting to new technologies quickly" },
];

const AboutSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="about" className="section-padding">
      <div ref={ref} className="container max-w-5xl mx-auto scroll-reveal">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-primary rounded-full mb-8" />

        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-12">
          I am a motivated Computer Science Engineering student at Sri Eshwar College of Engineering (2024–2028), passionate about software development, problem solving, and building impactful applications. I enjoy working on real-world projects and continuously improving my technical skills.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {highlights.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="glass rounded-xl p-6 hover:border-primary/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading font-semibold mb-1">{label}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
