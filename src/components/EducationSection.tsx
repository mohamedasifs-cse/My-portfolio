import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GraduationCap } from "lucide-react";

const EducationSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="education" className="section-padding">
      <div ref={ref} className="container max-w-5xl mx-auto scroll-reveal">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          <span className="text-gradient">Education</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-primary rounded-full mb-12" />

        <div className="relative pl-8 border-l-2 border-primary/30">
          <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center">
            <GraduationCap size={14} className="text-primary-foreground" />
          </div>
          <div className="glass rounded-xl p-6 ml-4">
            <span className="text-sm text-primary font-medium">2024 – 2028</span>
            <h3 className="text-xl font-heading font-semibold mt-2">
              B.E Computer Science and Engineering
            </h3>
            <p className="text-muted-foreground mt-1">
              Sri Eshwar College of Engineering, Coimbatore
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
