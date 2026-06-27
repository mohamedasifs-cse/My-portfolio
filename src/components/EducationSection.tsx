import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const EducationSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="education" className="section-padding bg-background">
      <div ref={ref} className="container max-w-7xl mx-auto scroll-reveal px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            <span className="text-primary">Education</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-6" />
          <p className="text-muted-foreground text-lg">
            My academic journey and continuous pursuit of knowledge in computer science and engineering.
          </p>
        </div>

        <div className="relative pl-8 md:pl-12 border-l-2 border-primary/30">
          {/* Timeline dot */}
          <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-primary/20 border-4 border-primary flex items-center justify-center glow">
            <GraduationCap size={16} className="text-primary" />
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 p-8 ml-4 md:ml-8 hover-lift">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-2 text-sm text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
                  <Calendar size={14} />
                  2024 – 2028
                </span>
                <span className="text-xs text-muted-foreground">●</span>
                <span className="text-xs text-muted-foreground">In Progress</span>
              </div>

              <h3 className="text-2xl font-heading font-bold mb-2 group-hover:text-primary transition-colors">
                Bachelor of Engineering (B.E)
              </h3>
              <h4 className="text-lg font-semibold text-muted-foreground mb-4">
                Computer Science and Engineering | CGPA: 7.49 (III Year)
              </h4>

              <div className="flex items-start gap-2 text-muted-foreground mb-6">
                <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <span>Sri Eshwar College of Engineering, Coimbatore, Tamil Nadu</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-white">Focus Areas:</strong> Full Stack Development (MERN), Data Structures & Algorithms, AI/ML, Database Management, System Design, Cloud Computing (AWS)
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-white">Key Achievements:</strong> Fourth Prize in Titanium Civilathon, Active hackathon participant, Completed MERN Stack internship with Better Tomorrow, 13+ professional certifications, LeetCode Max Rating: 1418
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-white">Coding Profiles:</strong> 150+ problems on LeetCode, 1350+ problems on SkillRack
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
