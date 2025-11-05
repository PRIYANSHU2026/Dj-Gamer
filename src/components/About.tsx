import { User, Zap, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section className="py-20 px-4 bg-background" id="about">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-cyan">About Me</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6 animate-slide-in-left opacity-0" style={{ animation: 'slide-in-left 0.8s ease-out 0.2s forwards' }}>
            <h3 className="text-2xl font-bold text-foreground">Profile</h3>
            <p className="text-foreground/80 leading-relaxed">
              Creative 3D Animator with a passion for breathing life into characters. 
              Skilled in cinematic and gameplay animation, with proven experience bridging 
              the gap between Maya/Blender workflows and real-time engines like Unreal and Unity.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-muted-foreground text-sm">Location</p>
                <p className="text-foreground font-medium">Karnataka, Bengaluru</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Email</p>
                <p className="text-primary font-medium">artistdrdjrao@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 animate-slide-in-right opacity-0" style={{ animation: 'slide-in-right 0.8s ease-out 0.4s forwards' }}>
            <Card className="p-6 bg-card border-border hover:border-primary/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 group hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-foreground">Experience</h4>
                  <p className="text-foreground/70 text-sm">
                    Professional work at Gameink Studio and Sherlock Studio, plus ongoing personal projects
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary/50 hover:shadow-[0_0_20px_rgba(251,146,60,0.3)] transition-all duration-300 group hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-all duration-300 group-hover:rotate-12">
                  <Zap className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-foreground">Specialization</h4>
                  <p className="text-foreground/70 text-sm">
                    Character & creature animation, rigging, combat systems, and real-time integration
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 group hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all duration-300 group-hover:rotate-12">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-foreground">Focus</h4>
                  <p className="text-foreground/70 text-sm">
                    Creating immersive gameplay experiences through high-quality character animations
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
