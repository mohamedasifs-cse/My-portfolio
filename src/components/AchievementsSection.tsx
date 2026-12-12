import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Award, ExternalLink, Trophy, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const hackathons = [
  {
    title: "Fourth Prize - Civilathon (Tech4Sustainability)",
    event: "Titanium 2026 – India's Biggest Tech Fest",
    organizer: "Rajalakshmi Engineering College, Chennai",
    date: "Feb 12–14, 2026",
    certificate: "/certificates/civilathon.jpeg",
    type: "image" as const,
    available: true, // Real certificate
  },
  {
    title: "HACKXELERATE'26 - National Level Hackathon",
    event: "National Level Hackathon",
    organizer: "KPR Institute of Engineering and Technology",
    date: "Apr 9-10, 2026",
    certificate: "/certificates/hackxelerate.jpg",
    type: "image" as const,
    available: true, // Real certificate
  },
  {
    title: "HackArena 2.0 Zonals Round",
    event: "Ignite Room Hackathon",
    organizer: "Ignite Room",
    date: "2025",
    certificate: "/certificates/hackarena.jpg",
    type: "image" as const,
    available: true, // Real certificate - PDF file
  },
];

const certifications = [
  {
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy",
    date: "May 2025",
    hours: "76 hours",
    link: "https://ude.my/UC-12c3c770-0d48-4396-933d-95f1c90f9db7",
    certificate: "/certificates/udemy_dsa.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
  },
  {
    title: "Java from Zero to First Job, Practical Guide",
    issuer: "Udemy",
    date: "Aug 2025",
    hours: "144 hours",
    link: "https://ude.my/UC-ffab73bf-78b6-4832-804a-9f69f683d3bc",
    certificate: "/certificates/udemy_java.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
  },
  {
    title: "Complete JS Bootcamp – JavaScript Programming in 7 Days",
    issuer: "Udemy",
    date: "Sep 2025",
    hours: "9.5 hours",
    link: "https://ude.my/UC-38bf0389-3be4-4e72-aff6-da2350bed4a8",
    certificate: "/certificates/udemy_js.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
  },
  {
    title: "Professional Certificate in SQL and SQL for Data Analysis",
    issuer: "Udemy",
    date: "Aug 2025",
    hours: "3 hours",
    link: "https://ude.my/UC-d536b793-76f2-43ef-885a-f2014301be9b",
    certificate: "/certificates/udemy_sql.jpeg",
    type: "image" as const,
    available: true, // Real certificate
  },
  {
    title: "Design Thinking - A Primer (85% - Elite with Top 5%)",
    issuer: "NPTEL (IIT Madras)",
    date: "Jan-Feb 2026",
    hours: "4 week course",
    link: undefined,
    certificate: "/certificates/nptel_design_thinking.jpg",
    type: "image" as const,
    available: true, // Real certificate
  },
  {
    title: "Organizational Behaviour (73% - Elite)",
    issuer: "NPTEL (IIT Hyderabad)",
    date: "Jul-Oct 2026",
    hours: "12 week course",
    link: undefined,
    certificate: "/certificates/nptel_organizational_behaviour.png",
    type: "image" as const,
    available: true,
  },
  {
    title: "MERN Stack Internship with Capstone Project",
    issuer: "Better Tomorrow",
    date: "Dec 1 - Dec 19, 2025",
    hours: "Full-stack development",
    link: undefined,
    certificate: "/certificates/better_tomorrow.jpg",
    type: "image" as const,
    available: true, // Real certificate
  },
  {
    title: "Oracle Java Badge",
    issuer: "Oracle",
    date: "2025",
    hours: undefined,
    link: undefined,
    certificate: "/certificates/oracle_java.pdf",
    type: "pdf" as const,
    available: false, // ⚠️ Need to add file
  },
  {
    title: "C Programming Training",
    issuer: "Spoken Tutorial, IIT Bombay",
    date: "Dec 2024",
    hours: "Score: 90%",
    link: undefined,
    certificate: "/certificates/c_programming.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
  },
  {
    title: "C++ Programming Training",
    issuer: "Spoken Tutorial, IIT Bombay",
    date: "Dec 2024",
    hours: "Score: 72.5%",
    link: undefined,
    certificate: "/certificates/cpp_programming.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
  },
  {
    title: "OOPs in Java",
    issuer: "Simplilearn SkillUp",
    date: "Sep 2025",
    hours: undefined,
    link: undefined,
    certificate: "/certificates/oops_java.jpeg",
    type: "image" as const,
    available: true, // Real certificate
  },
  {
    title: "Power BI Workshop",
    issuer: "OfficeMaster",
    date: "Nov 2024",
    hours: undefined,
    link: undefined,
    certificate: "/certificates/powerbi.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
  },
  {
    title: "Java – 50 Easy Challenges",
    issuer: "SkillRack",
    date: "Sep 2025",
    hours: undefined,
    link: "https://www.skillrack.com/cert/588805/JGB",
    certificate: "/certificates/java_easy.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
  },
  {
    title: "Java – 50 Very Easy Challenges",
    issuer: "SkillRack",
    date: "Aug 2025",
    hours: undefined,
    link: "https://www.skillrack.com/cert/586959/WCP",
    certificate: "/certificates/java_very_easy.pdf",
    type: "pdf" as const,
    available: true, // Real certificate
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
    <section id="achievements" className="section-padding bg-background">
      <div ref={ref} className="container max-w-7xl mx-auto scroll-reveal px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            <span className="text-white">Certifications</span> & Achievements
          </h2>
          <div className="w-20 h-1 bg-white rounded-full mb-6 mx-auto" />
          <p className="text-muted-foreground text-lg">
            Continuous learning and professional development through industry-recognized certifications and hackathon participation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              onClick={() =>
                setSelectedCert({
                  title: cert.title,
                  certificate: cert.certificate,
                  type: cert.type,
                })
              }
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-white/40 transition-all duration-300 p-6 cursor-pointer hover-lift"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <Award size={22} className="text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-sm leading-snug mb-2 group-hover:text-white transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    {cert.issuer}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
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
                      className="inline-flex items-center gap-1 text-xs text-white hover:underline"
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
        <div className="mt-20">
          <h3 className="text-3xl font-heading font-bold mb-8 text-center">
            <span className="text-white">Hackathon</span> Participation
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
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
                className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-white/40 transition-all duration-300 p-8 cursor-pointer hover-lift"
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10 flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                    <Trophy size={26} className="text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-lg leading-snug mb-2 group-hover:text-white transition-colors">
                      {hack.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-1">
                      {hack.event}
                    </p>
                    <p className="text-xs text-muted-foreground mb-3">
                      {hack.organizer}
                    </p>
                    <span className="inline-block text-xs text-white font-medium bg-white/10 border border-white/20 px-3 py-1 rounded-full">
                      {hack.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
