import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Gamepad2 } from "lucide-react";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";
import { useState } from "react";

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const projects = [
    {
      title: "Metroidvania Combat System",
      company: "Gameink Studio",
      description: "Designed and implemented combat character animations for an in-development Metroidvania game. Integrated animations in Unreal Engine with retargeting systems.",
      image: project1,
      tags: ["Unreal Engine", "Combat Animation", "Character Animation"],
      date: "2025"
    },
    {
      title: "Horror RPG Project",
      company: "Sherlock Studio",
      description: "Created character and gameplay animations for horror RPG projects. Collaborated with game designers and integrated assets into Unity for testing.",
      image: project2,
      tags: ["Unity", "Horror", "RPG", "Gameplay Animation"],
      date: "2024-2025"
    },
    {
      title: "Indie Horror Game",
      company: "Personal Project",
      description: "Developing an indie horror game in Unreal Engine 5, handling animation, gameplay, and integration. Collaborating with friends for rigging and animations.",
      image: project3,
      tags: ["Unreal Engine 5", "Indie Dev", "Horror", "Game Development"],
      date: "2022-Present"
    }
  ];

  return (
    <section className="py-20 px-4 bg-background" id="projects">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-cyan">Featured Projects</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          <p className="text-foreground/70 mt-4 max-w-2xl mx-auto">
            A showcase of my work in game animation and development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <Card 
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`overflow-hidden bg-card border-border transition-all duration-500 cursor-pointer animate-fade-in ${
                hoveredIndex === idx 
                  ? 'scale-110 border-primary shadow-[0_0_30px_rgba(6,182,212,0.5)] z-10 md:-translate-y-4' 
                  : 'hover:border-primary/50 scale-100'
              }`}
              style={{ 
                animationDelay: `${idx * 0.15}s`,
                transformOrigin: 'center'
              }}
            >
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hoveredIndex === idx ? 'scale-125 brightness-110' : 'scale-100'
                  }`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent transition-opacity duration-500 ${
                  hoveredIndex === idx ? 'opacity-40' : 'opacity-60'
                }`}></div>
                <div className="absolute top-4 right-4">
                  <div className={`p-2 bg-primary/20 backdrop-blur-sm rounded-full border border-primary/50 transition-all duration-300 ${
                    hoveredIndex === idx ? 'opacity-100 scale-110 rotate-12' : 'opacity-0 scale-90'
                  }`}>
                    <Gamepad2 className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </div>
              
              <div className={`p-6 transition-all duration-500 ${
                hoveredIndex === idx ? 'bg-primary/5' : ''
              }`}>
                <div className="mb-3">
                  <Badge 
                    variant="outline" 
                    className={`text-xs border-primary/50 mb-2 transition-all duration-300 ${
                      hoveredIndex === idx ? 'bg-primary text-primary-foreground border-primary shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'text-primary'
                    }`}
                  >
                    {project.company}
                  </Badge>
                  <h3 className={`text-xl font-bold transition-all duration-300 ${
                    hoveredIndex === idx ? 'text-primary glow-cyan' : 'text-foreground'
                  }`}>
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{project.date}</p>
                </div>
                
                <p className={`text-foreground/70 text-sm mb-4 transition-all duration-500 ${
                  hoveredIndex === idx ? 'line-clamp-none' : 'line-clamp-3'
                }`}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span 
                      key={tagIdx}
                      className={`px-2 py-1 rounded text-xs border transition-all duration-300 ${
                        hoveredIndex === idx 
                          ? 'bg-primary/20 border-primary/50 text-primary' 
                          : 'bg-muted/50 text-foreground/70 border-border'
                      }`}
                      style={{ 
                        transitionDelay: hoveredIndex === idx ? `${tagIdx * 50}ms` : '0ms'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
