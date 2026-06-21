import { ArrowDown, Github, Linkedin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium opacity-0 animate-fade-up">
          👋 Welcome to my portfolio
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.15s" }}>
          Mohamed <span className="text-gradient">Asif</span> S
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          Computer Science Engineering Student · Problem Solver · Aspiring Software Developer
        </p>

        <p className="text-muted-foreground max-w-xl mx-auto mb-10 opacity-0 animate-fade-up" style={{ animationDelay: "0.45s" }}>
          Passionate engineering student focused on building real-world applications and solving problems using technology.
        </p>

        <div className="flex items-center justify-center gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity glow"
          >
            View My Projects
            <ArrowDown size={16} />
          </a>
          <a
            href="https://github.com/mohamedasifs-cse"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/mohamed-asif-s-cse-66aa6a333/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
