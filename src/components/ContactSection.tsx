import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, Phone, Linkedin, Github, Send, MapPin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const ref = useScrollReveal();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/asifcscba10@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New Portfolio Message from ${form.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (response.ok) {
        toast({
          title: "Message Sent Successfully!",
          description: "Your message has been delivered to asifcscba10@gmail.com. I will reply to you soon!",
        });
        setForm({ name: "", email: "", message: "" });
      } else {
        throw new Error("API submission failed");
      }
    } catch (error) {
      // Fallback: Open mail client directly if API request fails
      const mailtoUrl = `mailto:asifcscba10@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(
        form.name
      )}&body=${encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
      )}`;
      window.location.href = mailtoUrl;

      toast({
        title: "Opening Email Client...",
        description: "Redirecting your message to asifcscba10@gmail.com",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div ref={ref} className="container max-w-7xl mx-auto scroll-reveal px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Let's <span className="text-muted-foreground">Connect</span>
          </h2>
          <div className="w-20 h-1 bg-white rounded-full mb-6 mx-auto" />
          <p className="text-muted-foreground text-lg">
            Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities and ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="rounded-2xl bg-card border border-border p-8 hover:border-white/40 transition-all duration-300">
              <h3 className="text-2xl font-heading font-bold mb-6">Get in Touch</h3>
              
              <div className="space-y-5">
                <a 
                  href="mailto:asifcscba10@gmail.com" 
                  className="flex items-center gap-4 text-muted-foreground hover:text-white transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Email</div>
                    <div className="text-sm font-medium">asifcscba10@gmail.com</div>
                  </div>
                </a>

                <a 
                  href="tel:+918778971677" 
                  className="flex items-center gap-4 text-muted-foreground hover:text-white transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Phone</div>
                    <div className="text-sm font-medium">+91 8778971677</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-muted-foreground group">
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Location</div>
                    <div className="text-sm font-medium">Coimbatore, Tamil Nadu, India</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl bg-card border border-border p-8 hover:border-white/40 transition-all duration-300">
              <h3 className="text-xl font-heading font-bold mb-6">Follow Me</h3>
              <div className="flex gap-4">
                <a 
                  href="https://www.linkedin.com/in/mohamed-asif-s-cse-66aa6a333/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white/10 text-white border border-white/20 hover:bg-white hover:text-black transition-all duration-300 font-medium"
                >
                  <Linkedin size={18} />
                  <span className="text-sm">LinkedIn</span>
                </a>
                <a 
                  href="https://github.com/mohamedasifs-cse" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white/10 text-white border border-white/20 hover:bg-white hover:text-black transition-all duration-300 font-medium"
                >
                  <Github size={18} />
                  <span className="text-sm">GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl bg-card border border-border p-8 hover:border-white/40 transition-all duration-300">
            <h3 className="text-2xl font-heading font-bold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Name"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message</label>
                <textarea
                  id="message"
                  placeholder="Tell me about your project or idea..."
                  required
                  maxLength={1000}
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all resize-none"
                />
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={18} className={loading ? "animate-pulse" : ""} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
