import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-gradient-hero opacity-40" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 container max-w-7xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium opacity-0 animate-fade-up">
              Software Developer Portfolio
            </div>

            <div className="space-y-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.15s" }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight">
                Build{" "}
                <span className="text-outline">
                  Digital
                </span>
                <br />
                Futures
              </h1>
            </div>

            <div className="space-y-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <h2 className="text-2xl md:text-3xl font-semibold text-white">
                Innovate. Develop. Succeed. Fast.
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
                Transform your ideas into cutting-edge web solutions. I craft high-performance websites and applications tailored to your business.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.45s" }}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-black font-semibold hover:bg-primary/90 transition-all duration-300 glow-lg hover-lift"
              >
                Get a Free Quote
                <ArrowRight size={20} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-black transition-all duration-300 font-semibold"
              >
                Our Services
              </a>
            </div>

            <div className="flex items-center gap-4 pt-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
              <a
                href="https://github.com/mohamedasifs-cse"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mohamed-asif-s-cse-66aa6a333/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:mohamedasif.s2024cse@sece.ac.in"
                className="w-12 h-12 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="/resume.pdf"
                download
                className="ml-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative opacity-0 animate-fade-up" style={{ animationDelay: "0.75s" }}>
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-pulse" />
              
              {/* Profile image container */}
              <div className="relative rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                <img
                  src="/profile.jpg"
                  alt="Mohamed Asif S - Software Developer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating accent elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-full animate-float" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 border-2 border-primary/20 rounded-full animate-float" style={{ animationDelay: "1s" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-up" style={{ animationDelay: "0.9s" }}>
        <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <span className="text-xs uppercase tracking-wider">Scroll Down</span>
          <div className="w-6 h-10 rounded-full border-2 border-current flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
