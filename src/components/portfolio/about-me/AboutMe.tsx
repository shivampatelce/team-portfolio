import { type FC, useEffect, useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { AboutMe } from '@/types/portfolio';
import { BrainCircuit, User } from 'lucide-react';

const AboutMe: FC<{ aboutMe: AboutMe }> = ({ aboutMe }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedPercentages, setAnimatedPercentages] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            aboutMe.skillExpertise.forEach((skill, index) => {
              setTimeout(() => {
                setAnimatedPercentages((prev) => {
                  const newPercentages = [...prev];
                  newPercentages[index] = skill.percentage;
                  return newPercentages;
                });
              }, index * 200);
            });
          }, 800);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [aboutMe.skillExpertise]);

  useEffect(() => {
    setAnimatedPercentages(new Array(aboutMe.skillExpertise.length).fill(0));
  }, [aboutMe.skillExpertise.length]);

  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-black';
    if (percentage >= 70) return 'bg-gray-700';
    if (percentage >= 50) return 'bg-gray-500';
    return 'bg-gray-400';
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="min-h-screen bg-gray-50 text-black py-16 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Me
            <div
              className={`w-20 h-1 bg-black mx-auto mt-4 transition-all duration-1000 delay-300 ${
                isVisible ? 'scale-x-100' : 'scale-x-0'
              }`}
            ></div>
          </h2>

          <p
            className={`text-2xl transition-all duration-1000 delay-500 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
          >
            {aboutMe.mainDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card
            className={`h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-1 shadow-md transform ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : '-translate-x-20 opacity-0'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <User className="w-8 h-8 mr-3 animate-pulse" />
                Who I Am
              </h3>
              <div className="space-y-4">
                {aboutMe.descriptions.map((desc, index) => (
                  <div
                    key={index}
                    className={`flex items-start transition-all duration-700 ${
                      isVisible
                        ? 'translate-x-0 opacity-100'
                        : '-translate-x-10 opacity-0'
                    }`}
                    style={{ transitionDelay: `${800 + index * 200}ms` }}
                  >
                    <div className="w-2 h-2 bg-black rounded-full mt-3 mr-4 flex-shrink-0 animate-pulse"></div>
                    <p className="text-lg text-gray-700 leading-relaxed hover:text-black transition-colors duration-300">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card
            className={`h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border-1 shadow-md transform ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : 'translate-x-20 opacity-0'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <BrainCircuit className="w-8 h-8 mr-3 animate-pulse" />
                Skill Expertise
              </h3>
              <div className="space-y-6">
                {aboutMe.skillExpertise.map((item, index) => (
                  <div
                    key={index}
                    className={`space-y-2 transition-all duration-700 ${
                      isVisible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-10 opacity-0'
                    }`}
                    style={{ transitionDelay: `${1000 + index * 150}ms` }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-800 hover:text-black transition-colors duration-300">
                        {item.skill}
                      </span>
                      <Badge
                        variant="outline"
                        className="border-black text-black hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-110"
                      >
                        {item.percentage}%
                      </Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-3 rounded-full transition-all duration-1500 ease-out transform hover:shadow-lg ${getProgressBarColor(
                          item.percentage
                        )}`}
                        style={{
                          width: `${animatedPercentages[index] || 0}%`,
                          boxShadow:
                            animatedPercentages[index] > 0
                              ? `0 0 10px ${
                                  item.percentage >= 90
                                    ? '#000'
                                    : item.percentage >= 70
                                    ? '#374151'
                                    : '#6b7280'
                                }`
                              : 'none',
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div
          className="absolute -top-10 -left-10 w-32 h-32 bg-gray-200 rounded-full opacity-20 animate-bounce"
          style={{ animationDuration: '6s' }}
        ></div>
        <div
          className="absolute -bottom-10 -right-10 w-24 h-24 bg-gray-300 rounded-full opacity-30 animate-bounce"
          style={{ animationDuration: '8s', animationDelay: '2s' }}
        ></div>
        <div
          className="absolute top-1/2 -right-5 w-16 h-16 bg-gray-200 rounded-full opacity-25 animate-pulse"
          style={{ animationDuration: '4s' }}
        ></div>
      </div>
    </section>
  );
};

export default AboutMe;
