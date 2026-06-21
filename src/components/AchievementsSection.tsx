import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Award, ExternalLink, Trophy, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const hackathons = [
  {
    title: "Civilathon – Tech4Sustainability",
    event: "Titanium 2026 – India's Biggest Tech Fest",
    organizer: "Rajalakshmi Engineering College, Chennai",
    date: "Feb 12–14, 2026",
    certificate: "/certificates/civilathon.jpeg",
    type: "image" as const,
  },
];

const certifications = [
  {
    title: "Java from Zero to First Job, Practical Guide",
    issuer: "Udemy",
    date: "Aug 2025",
    hours: "144 hours",
    link: "https://ude.my/UC-ffab73bf-78b6-4832-804a-9f69f683d3bc",
    certificate: "/certificates/udemy_java.pdf",
    type: "pdf" as const,
  },
  {
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy",
    date: "May 2025",
    hours: "76 hours",
    link: "https://ude.my/UC-12c3c770-0d48-4396-933d-95f1c90f9db7",
    certificate: "/certificates/udemy_dsa.pdf",
    type: "pdf" as const,
  },
  {
    title: "Professional Certificate in SQL and SQL for Data Analysis",
    issuer: "Udemy",
    date: "Aug 2025",
    hours: "3 hours",
    link: "https://ude.my/UC-d536b793-76f2-43ef-885a-f2014301be9b",
    certificate: "/certificates/udemy_sql.jpeg",
    type: "image" as const,
  },
  {
    title: "Complete JS Bootcamp – JavaScript Programming in 7 Days",
    issuer: "Udemy",
    date: "Sep 2025",
    hours: "9.5 hours",
    link: "https://ude.my/UC-38bf0389-3be4-4e72-aff6-da2350bed4a8",
    certificate: "/certificates/udemy_js.pdf",
    type: "pdf" as const,
  },
  {
    title: "OOPs in Java",
    issuer: "Simplilearn SkillUp",
    date: "Sep 2025",
    hours: undefined,
    link: undefined,
    certificate: "/certificates/oops_java.jpeg",
    type: "image" as const,
  },
  {
    title: "C Programming Training",
    issuer: "Spoken Tutorial, IIT Bombay",
    date: "Dec 2024",
    hours: "Score: 90%",
    link: undefined,
    certificate: "/certificates/c_programming.pdf",
    type: "pdf" as const,
  },
  {
    title: "C++ Programming Training",
    issuer: "Spoken Tutorial, IIT Bombay",
    date: "Dec 2024",
    hours: "Score: 72.5%",
    link: undefined,
    certificate: "/certificates/cpp_programming.pdf",
    type: "pdf" as const,
  },
  {
    title: "Power BI Workshop",
    issuer: "OfficeMaster",
    date: "Nov 2024",
    hours: undefined,
    link: undefined,
    certificate: "/certificates/powerbi.pdf",
    type: "pdf" as const,
  },
  {
    title: "Java – 50 Easy Challenges",
    issuer: "SkillRack",
    date: "Sep 2025",
    hours: undefined,
    link: "https://www.skillrack.com/cert/588805/JGB",
    certificate: "/certificates/java_easy.pdf",
    type: "pdf" as const,
  },
  {
    title: "Java – 50 Very Easy Challenges",
    issuer: "SkillRack",
    date: "Aug 2025",
    hours: undefined,
    link: "https://www.skillrack.com/cert/586959/WCP",
    certificate: "/certificates/java_very_easy.pdf",
    type: "pdf" as const,
  },
];

const AchievementsSection = () => {
  const ref = useScrollReveal();
  const [selectedCert, setSelectedCert] = useState<{
    title: string;
    certificate: string;
    type: "pdf" | "image";
  } | null>(null);

  return (
    <section id="achievements" className="section-padding">
      <div ref={ref} className="container max-w-5xl mx-auto scroll-reveal">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          <span className="text-gradient">Certifications & Achievements</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-primary rounded-full mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              onClick={() =>
                setSelectedCert({
                  title: cert.title,
                  certificate: cert.certificate,
                  type: cert.type,
                })
              }
              className="glass rounded-xl p-5 hover:border-primary/30 transition-colors group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Award size={20} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm leading-snug mb-1 group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    {cert.issuer}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{cert.date}</span>
                    {cert.hours && (
                      <>
                        <span className="text-border">•</span>
                        <span>{cert.hours}</span>
                      </>
                    )}
                  </div>
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2"
                    >
                      Verify <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hackathon Participation */}
        <h3 className="text-2xl font-heading font-bold mt-14 mb-6">
          <span className="text-gradient">Hackathon Participation</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {hackathons.map((hack) => (
            <div
              key={hack.title}
              onClick={() =>
                setSelectedCert({
                  title: hack.title,
                  certificate: hack.certificate,
                  type: hack.type,
                })
              }
              className="glass rounded-xl p-5 hover:border-primary/30 transition-colors group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Trophy size={20} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm leading-snug mb-1 group-hover:text-primary transition-colors">
                    {hack.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-1">
                    {hack.event}
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    {hack.organizer}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {hack.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Viewer Dialog */}
      <Dialog
        open={!!selectedCert}
        onOpenChange={(open) => !open && setSelectedCert(null)}
      >
        <DialogContent className="max-w-4xl w-[95vw] h-[85vh] p-0 overflow-hidden bg-background border-border">
          <div className="flex items-center justify-between px-5 py-3 border-b border-border">
            <h3 className="font-semibold text-sm truncate pr-4">
              {selectedCert?.title}
            </h3>
            <button
              onClick={() => setSelectedCert(null)}
              className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
            >
              <X size={16} />
            </button>
          </div>
          <div className="flex-1 w-full h-[calc(85vh-52px)] overflow-auto">
            {selectedCert?.type === "image" ? (
              <img
                src={selectedCert.certificate}
                alt={selectedCert.title}
                className="w-full h-full object-contain p-4"
              />
            ) : selectedCert?.type === "pdf" ? (
              <iframe
                src={selectedCert.certificate}
                title={selectedCert.title}
                className="w-full h-full border-0"
              />
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AchievementsSection;
