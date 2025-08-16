import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { FC } from 'react';
import type { Skills } from '@/types/portfolio';
import { useEffect, useState, useRef } from 'react';

const Skills: FC<{ skills: Skills }> = ({ skills }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<number[][]>([]);
  const [visibleTechs, setVisibleTechs] = useState<boolean[]>([]);
  const [counters, setCounters] = useState({
    technologies: 0,
    categories: 0,
    proficiency: 0,
  });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          setTimeout(() => {
            skills.skillCategories.forEach((category, categoryIndex) => {
              category.skills.forEach((skill, skillIndex) => {
                setTimeout(() => {
                  setAnimatedSkills((prev) => {
                    const newSkills = [...prev];
                    if (!newSkills[categoryIndex])
                      newSkills[categoryIndex] = [];
                    newSkills[categoryIndex][skillIndex] = skill.level;
                    return newSkills;
                  });
                }, categoryIndex * 500 + skillIndex * 200);
              });
            });
          }, 800);

          setTimeout(() => {
            skills.technologies.forEach((_, index) => {
              setTimeout(() => {
                setVisibleTechs((prev) => {
                  const newVisible = [...prev];
                  newVisible[index] = true;
                  return newVisible;
                });
              }, index * 50);
            });
          }, 1500);

          setTimeout(() => {
            let techCount = 0;
            let catCount = 0;
            let profCount = 0;

            const techInterval = setInterval(() => {
              if (techCount < skills.technologies.length) {
                techCount++;
                setCounters((prev) => ({ ...prev, technologies: techCount }));
              }
            }, 30);

            const catInterval = setInterval(() => {
              if (catCount < skills.skillCategories.length) {
                catCount++;
                setCounters((prev) => ({ ...prev, categories: catCount }));
              }
            }, 100);

            const profInterval = setInterval(() => {
              if (profCount < 90) {
                profCount += 2;
                setCounters((prev) => ({ ...prev, proficiency: profCount }));
              }
            }, 40);

            setTimeout(() => {
              clearInterval(techInterval);
              clearInterval(catInterval);
              clearInterval(profInterval);
            }, 3000);
          }, 2000);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [skills]);

  useEffect(() => {
    const initialSkills = skills.skillCategories.map((category) =>
      new Array(category.skills.length).fill(0)
    );
    setAnimatedSkills(initialSkills);
    setVisibleTechs(new Array(skills.technologies.length).fill(false));
  }, [skills]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-16 px-4 bg-gray-50 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Skills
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
            Technical expertise and proficiency across various technologies and
            tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skills.skillCategories.map((category, index) => (
            <Card
              key={index}
              className={`border-1 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 transform ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-20 opacity-0'
              }`}
              style={{ transitionDelay: `${600 + index * 200}ms` }}
            >
              <CardContent className="p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 transition-transform duration-700 hover:scale-x-100"></div>

                <h3 className="text-xl font-bold text-black mb-6 border-b border-gray-200 pb-2 hover:text-gray-700 transition-colors duration-300">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className={`transition-all duration-500 ${
                        isVisible
                          ? 'translate-x-0 opacity-100'
                          : '-translate-x-10 opacity-0'
                      }`}
                      style={{
                        transitionDelay: `${
                          800 + index * 200 + skillIndex * 100
                        }ms`,
                      }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-black hover:text-gray-700 transition-colors duration-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-600 hover:text-black transition-colors duration-300">
                          {skill.level}%
                        </span>
                      </div>
                      <Progress
                        value={animatedSkills[index]?.[skillIndex] || 0}
                        className="h-2 bg-gray-200 hover:h-3 transition-all duration-300"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          className={`mb-16 transition-all duration-1000 delay-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          <h3 className="text-2xl font-bold text-black text-center mb-8 hover:text-gray-700 transition-colors duration-300">
            Technologies & Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.technologies.map((tech, index) => (
              <Badge
                key={index}
                variant="outline"
                className={`border-2 text-black hover:bg-black hover:text-white transition-all duration-300 px-4 py-2 text-sm font-medium transform hover:scale-110 hover:shadow-lg ${
                  visibleTechs[index]
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${1200 + index * 50}ms` }}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <Card
          className={`border-1 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
          style={{ transitionDelay: '1800ms' }}
        >
          <CardContent className="p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 transform scale-x-0 transition-transform duration-1000 hover:scale-x-100"></div>

            <h3 className="text-2xl font-bold text-center text-black mb-8 hover:text-gray-700 transition-colors duration-300">
              Expertise Overview
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group hover:transform hover:scale-110 transition-all duration-300">
                <div className="text-3xl font-bold text-black mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {counters.technologies}+
                </div>
                <div className="text-gray-600 text-sm group-hover:text-gray-800 transition-colors duration-300">
                  Technologies
                </div>
              </div>
              <div className="group hover:transform hover:scale-110 transition-all duration-300">
                <div className="text-3xl font-bold text-black mb-2 group-hover:text-purple-600 transition-colors duration-300">
                  {counters.categories}
                </div>
                <div className="text-gray-600 text-sm group-hover:text-gray-800 transition-colors duration-300">
                  Main Categories
                </div>
              </div>
              <div className="group hover:transform hover:scale-110 transition-all duration-300">
                <div className="text-3xl font-bold text-black mb-2 group-hover:text-green-600 transition-colors duration-300">
                  {counters.proficiency}%
                </div>
                <div className="text-gray-600 text-sm group-hover:text-gray-800 transition-colors duration-300">
                  Avg Proficiency
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div
          className="absolute top-20 right-10 w-24 h-24 bg-blue-100 rounded-full opacity-20 animate-bounce"
          style={{ animationDuration: '5s' }}
        ></div>
        <div
          className="absolute bottom-32 left-10 w-16 h-16 bg-purple-100 rounded-full opacity-30 animate-bounce"
          style={{ animationDuration: '4s', animationDelay: '1s' }}
        ></div>
        <div
          className="absolute top-1/2 right-5 w-12 h-12 bg-green-100 rounded-full opacity-25 animate-pulse"
          style={{ animationDuration: '3s' }}
        ></div>
      </div>
    </section>
  );
};

export default Skills;
