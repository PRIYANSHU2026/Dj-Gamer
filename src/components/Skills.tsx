import { Card } from "@/components/ui/card";
import { Box, Wrench, Gamepad2, Languages } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Gamepad2,
      title: "Animation Skills",
      color: "primary",
      skills: ["Character Animation", "Creature Animation", "Rigging", "Combat Systems"]
    },
    {
      icon: Wrench,
      title: "Software & Tools",
      color: "secondary",
      skills: ["Blender", "Autodesk Maya", "Cascadeur", "Unreal Engine", "Unity"]
    },
    {
      icon: Box,
      title: "Core Competencies",
      color: "primary",
      skills: ["Problem-Solving", "Project Management", "Team Collaboration", "Asset Integration"]
    },
    {
      icon: Languages,
      title: "Languages",
      color: "secondary",
      skills: ["English", "Hindi", "Kannada"]
    }
  ];

  return (
    <section className="py-20 px-4 bg-card/30" id="skills">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-orange">Skills & Expertise</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Card 
                key={idx}
                className="p-6 bg-card border-border hover:border-primary/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all duration-500 animate-fade-in group hover:scale-105"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 bg-${category.color}/10 rounded-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <Icon className={`h-6 w-6 text-${category.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-4 text-foreground">{category.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIdx) => (
                      <span
                          key={skillIdx}
                          className="px-3 py-1 bg-muted/50 rounded-full text-sm text-foreground/80 border border-border hover:border-primary/50 hover:bg-primary/20 hover:text-primary hover:scale-110 transition-all duration-300 cursor-pointer"
                          style={{ transitionDelay: `${skillIdx * 50}ms` }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
