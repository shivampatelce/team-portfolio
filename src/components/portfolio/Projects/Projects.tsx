import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, ExternalLink, Github, Calendar } from 'lucide-react';
import type { Project } from '@/types/portfolio';
import type { FC } from 'react';
import { useEffect, useState, useRef } from 'react';

const Projects: FC<{ projects: Project[] }> = ({ projects }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);
  const [counter, setCounter] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          projects.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }, index * 150);
          });

          setTimeout(() => {
            let count = 0;
            const interval = setInterval(() => {
              if (count < projects.length) {
                count++;
                setCounter(count);
              } else {
                clearInterval(interval);
              }
            }, 100);
          }, projects.length * 150 + 500);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [projects]);

  useEffect(() => {
    setVisibleCards(new Array(projects.length).fill(false));
  }, [projects.length]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-black text-black hover:bg-black hover:text-white';
      case 'in-progress':
        return 'border-gray-400 text-gray-600 hover:bg-gray-400 hover:text-white';
      case 'maintenance':
        return 'border-gray-300 text-gray-500 hover:bg-gray-300 hover:text-white';
      default:
        return 'border-gray-300 text-gray-500 hover:bg-gray-300 hover:text-white';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'maintenance':
        return 'Maintenance';
      default:
        return 'Unknown';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 px-4 max-w-7xl mx-auto relative overflow-hidden"
    >
      <div
        className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Projects
            <div
              className={`w-20 h-1 bg-black mx-auto mt-4 transition-all duration-1000 delay-300 transform ${
                isVisible ? 'scale-x-100' : 'scale-x-0'
              }`}
            ></div>
          </h2>
        </div>
        <p
          className={`text-gray-600 text-lg max-w-2xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          A showcase of my recent work, featuring web applications, mobile apps,
          and other development projects
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card
            key={index}
            className={`border border-gray-200 hover:border-black hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group h-full flex flex-col transform hover:scale-105 ${
              visibleCards[index]
                ? 'translate-y-0 opacity-100'
                : 'translate-y-20 opacity-0'
            }`}
            style={{ transitionDelay: `${700 + index * 150}ms` }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-black transform scale-x-0 transition-transform duration-700 group-hover:scale-x-100"></div>

            <CardHeader className="pb-3 relative">
              <div className="flex items-start justify-between mb-2">
                <Badge
                  variant="outline"
                  className="text-xs border-gray-300 text-gray-600 transition-all duration-300 hover:scale-110 hover:bg-gray-100"
                >
                  {project.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs transition-all duration-300 hover:scale-110 ${getStatusColor(
                    project.status
                  )}`}
                >
                  {getStatusText(project.status)}
                </Badge>
              </div>

              <CardTitle className="text-xl font-semibold text-black mb-2 group-hover:text-gray-700 transition-colors duration-300">
                {project.title}
              </CardTitle>

              <p className="text-gray-700 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                {project.description}
              </p>
            </CardHeader>

            <CardContent className="pt-0 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-4 group/date">
                <Calendar className="w-4 h-4 text-gray-500 transition-all duration-300 group-hover/date:scale-110 group-hover/date:text-black" />
                <span className="text-sm text-gray-500 group-hover/date:text-gray-700 transition-colors duration-300">
                  {project.date}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-1 group-hover:text-gray-800 transition-colors duration-300">
                {project.longDescription}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, techIndex) => (
                  <Badge
                    key={techIndex}
                    variant="secondary"
                    className={`text-xs bg-gray-100 text-black border-0 hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-md ${
                      visibleCards[index]
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-5 opacity-0'
                    }`}
                    style={{
                      transitionDelay: `${
                        900 + index * 150 + techIndex * 50
                      }ms`,
                      animationDelay: `${900 + index * 150 + techIndex * 50}ms`,
                    }}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2 mt-auto">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm group/live"
                  >
                    <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover/live:rotate-12" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      project.liveUrl ? 'flex-1' : 'w-full'
                    } inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:border-black hover:text-black hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm group/github`}
                  >
                    <Github className="w-4 h-4 transition-transform duration-300 group-hover/github:rotate-12" />
                    Code
                  </a>
                )}
              </div>

              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-black rounded-full opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-150"></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div
        className={`text-center mt-12 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
        style={{ transitionDelay: `${projects.length * 150 + 1000}ms` }}
      >
        <div className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-lg bg-gray-50 hover:bg-white hover:shadow-lg hover:scale-105 transition-all duration-300 group/counter">
          <Code className="w-4 h-4 text-gray-500 transition-all duration-300 group-hover/counter:text-black group-hover/counter:rotate-12" />
          <span className="text-sm text-gray-600 group-hover/counter:text-black transition-colors duration-300">
            {counter} Projects Completed
          </span>
        </div>
      </div>

      <div
        className="absolute top-20 left-10 w-20 h-20 bg-gray-100 rounded-full opacity-20 animate-bounce"
        style={{ animationDuration: '4s' }}
      ></div>
      <div
        className="absolute bottom-20 right-10 w-16 h-16 bg-gray-200 rounded-full opacity-30 animate-bounce"
        style={{ animationDuration: '5s', animationDelay: '1s' }}
      ></div>
      <div
        className="absolute top-1/2 right-5 w-12 h-12 bg-gray-300 rounded-full opacity-25 animate-pulse"
        style={{ animationDuration: '3s' }}
      ></div>
    </section>
  );
};

export default Projects;
