import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9380304029",
      href: "tel:+919380304029"
    },
    {
      icon: Mail,
      label: "Email",
      value: "artistdrdjrao@gmail.com",
      href: "mailto:artistdrdjrao@gmail.com"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Karnataka, Bengaluru",
      href: null
    }
  ];

  return (
    <section className="py-20 px-4 bg-background" id="contact">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-cyan">Get In Touch</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          <p className="text-foreground/70 mt-4 max-w-2xl mx-auto">
            Let's collaborate on your next game project. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {contactInfo.map((info, idx) => {
            const Icon = info.icon;
            return (
              <Card 
                key={idx}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 text-center group animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex flex-col items-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{info.label}</h3>
                  {info.href ? (
                    <a 
                      href={info.href}
                      className="text-foreground/70 hover:text-primary transition-colors text-sm"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-foreground/70 text-sm">{info.value}</p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-8 bg-card border-border text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Work Together?</h3>
          <p className="text-foreground/70 mb-6 max-w-xl mx-auto">
            I'm currently available for freelance projects and full-time opportunities. 
            Let's create something amazing!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <a href="mailto:artistdrdjrao@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                Send Email
              </a>
            </Button>
            <Button variant="neon" size="lg" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-5 w-5" />
                View Portfolio
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
