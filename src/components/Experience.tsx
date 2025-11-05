import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      type: "work",
      title: "3D Animator",
      company: "Gameink Studio",
      period: "April 2025 - Present",
      description: [
        "Designed and implemented combat character animations for Metroidvania game",
        "Integrating animations in Unreal and re-targeting animations",
        "Collaborated with development team on gameplay mechanics"
      ]
    },
    {
      type: "work",
      title: "3D Animator Intern",
      company: "Sherlock Studio",
      period: "December 2024 - May 2025",
      description: [
        "Created character and gameplay animations for Horror RPG projects",
        "Collaborated with game designers and integrated assets into Unity",
        "Participated in iterative design and testing processes"
      ]
    },
    {
      type: "work",
      title: "Indie Game Developer",
      company: "Personal Projects",
      period: "2022 - Present",
      description: [
        "Developing indie horror game in Unreal Engine 5",
        "Handling animation, gameplay, and integration",
        "Collaborating with friends for rigging and animations",
        "Learning new tools and staying updated on industry releases"
      ]
    },
    {
      type: "education",
      title: "Bachelor's Degree",
      company: "Animation & Game Design",
      period: "Arena Animation - Mysore University",
      description: [
        "Karnataka, Bengaluru",
        "Comprehensive training in animation and game development"
      ]
    }
  ];

  return (
    <section className="py-20 px-4 bg-card/30" id="experience">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-orange">Experience & Education</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary"></div>

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div 
                key={idx}
                className={`relative animate-fade-in group/item hover:translate-x-2 transition-all duration-300 ${
                  idx % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'
                }`}
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <Card className="ml-16 md:ml-0 p-6 bg-card border-border hover:border-primary/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-500 group">
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 top-6 -ml-0.5 md:-ml-2.5 w-5 h-5 rounded-full bg-background border-2 border-primary group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.8)] transition-all duration-300">
                    <div className="absolute inset-1 rounded-full bg-primary group-hover:animate-pulse-glow"></div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className={`p-3 ${exp.type === 'work' ? 'bg-primary/10' : 'bg-secondary/10'} rounded-lg shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      {exp.type === 'work' ? (
                        <Briefcase className="h-6 w-6 text-primary" />
                      ) : (
                        <GraduationCap className="h-6 w-6 text-secondary" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                      <p className="text-primary font-medium mb-1">{exp.company}</p>
                      <p className="text-muted-foreground text-sm mb-3">{exp.period}</p>
                      <ul className="space-y-1">
                        {exp.description.map((item, itemIdx) => (
                          <li key={itemIdx} className="text-foreground/70 text-sm flex items-start">
                            <span className="text-primary mr-2">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
