import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Building2 } from 'lucide-react';
import type { FC } from 'react';
import type { Experience } from '@/types/portfolio';
import { useEffect, useState, useRef } from 'react';

const Experience: FC<{ experiences: Experience[] }> = ({ experiences }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          experiences.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }, index * 200);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [experiences]);

  useEffect(() => {
    setVisibleCards(new Array(experiences.length).fill(false));
  }, [experiences.length]);

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'full-time':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'internship':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-16 px-4 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience
            <div
              className={`w-20 h-1 bg-black mx-auto mt-4 transition-all duration-1000 delay-300 transform ${
                isVisible ? 'scale-x-100' : 'scale-x-0'
              }`}
            ></div>
          </h2>
          <p
            className={`text-gray-600 max-w-2xl mx-auto transition-all duration-1000 delay-500 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
          >
            My professional journey and key contributions
          </p>
        </div>

        <div className="flex flex-1 justify-center gap-6 flex-wrap">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className={`h-full hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-0 shadow-md max-w-xl transform hover:scale-105 ${
                visibleCards[index]
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-20 opacity-0'
              }`}
              style={{
                transitionDelay: `${600 + index * 200}ms`,
                animationDelay: `${600 + index * 200}ms`,
              }}
            >
              <CardContent className="p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform scale-x-0 transition-transform duration-700 hover:scale-x-100"></div>

                <div className="mb-4">
                  <Badge
                    className={`${getTypeColor(
                      exp.type
                    )} mb-2 transition-all duration-300 transform hover:scale-110`}
                  >
                    {exp.type}
                  </Badge>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 hover:text-black transition-colors duration-300">
                    {exp.role}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-2 group">
                    <Building2 className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-sm group-hover:text-black transition-colors duration-300">
                      {exp.company}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm text-gray-500">
                  <div className="flex items-center group">
                    <Calendar className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
                    <span className="group-hover:text-gray-700 transition-colors duration-300">
                      {exp.period}
                    </span>
                  </div>
                  <div className="flex items-center group">
                    <MapPin className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:text-red-500" />
                    <span className="group-hover:text-gray-700 transition-colors duration-300">
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 text-sm mb-4 leading-relaxed hover:text-gray-900 transition-colors duration-300">
                  {exp.description}
                </p>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2 text-sm hover:text-black transition-colors duration-300">
                    Technologies:
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {exp.technologies.slice(0, 4).map((tech, techIndex) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 transition-all duration-300 transform hover:scale-110 hover:bg-gray-200 hover:shadow-md"
                        style={{
                          animationDelay: `${
                            1000 + index * 200 + techIndex * 100
                          }ms`,
                          opacity: visibleCards[index] ? 1 : 0,
                          transform: visibleCards[index]
                            ? 'translateY(0)'
                            : 'translateY(10px)',
                        }}
                      >
                        {tech}
                      </Badge>
                    ))}
                    {exp.technologies.length > 4 && (
                      <Badge
                        variant="secondary"
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 transition-all duration-300 transform hover:scale-110 hover:bg-gray-200 hover:shadow-md"
                        style={{
                          animationDelay: `${1000 + index * 200 + 400}ms`,
                          opacity: visibleCards[index] ? 1 : 0,
                          transform: visibleCards[index]
                            ? 'translateY(0)'
                            : 'translateY(10px)',
                        }}
                      >
                        +{exp.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-0 transition-all duration-500 hover:opacity-100 hover:scale-150"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          className="absolute top-20 left-10 w-20 h-20 bg-blue-100 rounded-full opacity-30 animate-bounce"
          style={{ animationDuration: '4s' }}
        ></div>
        <div
          className="absolute bottom-20 right-10 w-16 h-16 bg-purple-100 rounded-full opacity-40 animate-bounce"
          style={{ animationDuration: '6s', animationDelay: '1s' }}
        ></div>
        <div
          className="absolute top-1/2 left-5 w-8 h-8 bg-pink-100 rounded-full opacity-50 animate-pulse"
          style={{ animationDuration: '3s' }}
        ></div>
      </div>
    </section>
  );
};

export default Experience;
