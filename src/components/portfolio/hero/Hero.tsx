import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { FC } from 'react';
import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

const Hero: FC<{
  fullName: string;
  intro: string;
  githubUrl: string;
  technologies: string[];
}> = ({ fullName, intro, githubUrl, technologies }) => {
  const { teamMemberName } = useParams<{ teamMemberName: string }>();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleViewWork = () => {
    window.open(githubUrl, '_blank', 'noopener,noreferrer');
  };

  const handleContactMe = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen bg-white text-black flex items-center justify-center px-4 pb-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div
          className={`space-y-6 text-center lg:text-left transition-all duration-1000 ${
            isVisible
              ? 'translate-x-0 opacity-100'
              : '-translate-x-20 opacity-0'
          }`}
        >
          <div className="space-y-2">
            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight transition-all duration-1200 delay-200 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
            >
              Hello, I'm{' '}
              <span className="relative inline-block">
                {fullName}
                <div
                  className={`absolute -bottom-2 left-0 right-0 h-1 bg-black transition-all duration-1000 delay-700 ${
                    isVisible ? 'w-full' : 'w-0'
                  }`}
                ></div>
              </span>
            </h1>
            <p
              className={`text-xl md:text-2xl text-gray-600 font-light transition-all duration-1000 delay-400 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
            >
              Full Stack Developer
            </p>
          </div>

          <p
            className={`text-lg text-gray-700 max-w-xl leading-relaxed transition-all duration-1000 delay-600 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
          >
            {intro}
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start transition-all duration-1000 delay-800 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
          >
            <Button
              size="lg"
              onClick={handleViewWork}
              className="bg-black text-white hover:bg-gray-800 transition-all duration-300 px-8 py-3 text-lg transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleContactMe}
              className="border-black text-black hover:bg-black hover:text-white transition-all duration-300 px-8 py-3 text-lg transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              Contact Me
            </Button>
          </div>

          <div
            className={`flex flex-wrap gap-3 justify-center lg:justify-start pt-4 transition-all duration-1000 delay-1000 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-10 opacity-0'
            }`}
          >
            {technologies.map((tech, index) => (
              <Badge
                key={tech}
                className={`bg-gray-100 text-black hover:bg-gray-200 transition-all duration-300 px-3 py-1 transform hover:scale-110 hover:shadow-md ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{
                  transitionDelay: `${1200 + index * 100}ms`,
                  animationDelay: `${1200 + index * 100}ms`,
                }}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div
          className={`flex justify-center lg:justify-end transition-all duration-1200 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
          }`}
        >
          <div className="relative">
            <div className="w-80 h-80 md:w-96 md:h-96 bg-gray-100 border-2 border-black rounded-2xl overflow-hidden relative group transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
              <img
                src={`/assets/${teamMemberName}.png`}
                alt={fullName}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:rotate-1"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const placeholder = target.nextElementSibling as HTMLElement;
                  if (placeholder) placeholder.style.display = 'flex';
                }}
              />
              <div
                className="w-full h-full flex items-center justify-center text-gray-500 absolute inset-0 transition-all duration-300"
                style={{ display: 'none' }}
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 border-2 border-gray-300 rounded-full flex items-center justify-center animate-pulse">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm">Photo not found</p>
                </div>
              </div>
            </div>

            <div
              className={`absolute -top-4 -left-4 w-8 h-8 border-2 border-black transition-all duration-1000 delay-500 ${
                isVisible ? 'scale-100 rotate-0' : 'scale-0 -rotate-180'
              }`}
            ></div>
            <div
              className={`absolute -bottom-4 -right-4 w-8 h-8 bg-black transition-all duration-1000 delay-700 ${
                isVisible ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
              }`}
            ></div>

            <div
              className="absolute -z-10 -top-8 -left-8 w-4 h-4 bg-gray-300 rounded-full animate-bounce"
              style={{ animationDelay: '0s', animationDuration: '3s' }}
            ></div>
            <div
              className="absolute -z-10 -bottom-8 -right-8 w-3 h-3 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: '1s', animationDuration: '4s' }}
            ></div>
            <div
              className="absolute -z-10 top-1/2 -right-12 w-2 h-2 bg-gray-300 rounded-full animate-bounce"
              style={{ animationDelay: '2s', animationDuration: '5s' }}
            ></div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute top-20 left-20 w-64 h-64 bg-gray-100 rounded-full opacity-30 animate-pulse"
          style={{ animationDuration: '4s' }}
        ></div>
        <div
          className="absolute bottom-20 right-20 w-48 h-48 bg-gray-200 rounded-full opacity-20 animate-pulse"
          style={{ animationDuration: '6s', animationDelay: '2s' }}
        ></div>
      </div>
    </section>
  );
};

export default Hero;
