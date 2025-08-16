import { useNavigate, useParams } from 'react-router';
import { useEffect, useState } from 'react';
import type { Config } from '@/types/portfolio';
import Hero from './hero/Hero';
import AboutMe from './about-me/AboutMe';
import Experience from './experience/Experience';
import Skills from './skills/Skills';
import Certifications from './certifications/certifications';
import Contact from './Contact/Contact';
import Projects from './Projects/Projects';
import Footer from './footer/Footer';
import TEAM from '@/const/team';

const Portfolio = () => {
  const { teamMemberName } = useParams<{ teamMemberName: string }>();
  const [config, setConfig] = useState<Config | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadConfig = async () => {
      try {
        if (!teamMemberName) return;

        const configModule = await import(
          `../../config/${teamMemberName}.config.json`
        );
        setConfig(configModule.default);
      } catch (err) {
        navigate(`/portfolio/${TEAM.SHIVAM}`, { replace: true });
        console.error('Failed to load config:', err);
      }
    };

    loadConfig();
  }, [teamMemberName]);

  if (!config) return <p>Loading...</p>;

  return (
    <>
      <Hero
        fullName={config.fullName}
        intro={config.intro}
        githubUrl={config.githubUrl}
        technologies={config.technologies || []}
      />
      {config.aboutMe && <AboutMe aboutMe={config.aboutMe} />}
      {config.experiences && config.experiences && (
        <Experience experiences={config.experiences} />
      )}
      {config.skills && <Skills skills={config.skills} />}
      {config.projects && config.projects.length && (
        <Projects projects={config.projects} />
      )}
      {config.certifications && config.certifications.length && (
        <Certifications certifications={config.certifications} />
      )}
      {config.contactInfo && config.contactInfo.length && (
        <Contact contactInfo={config.contactInfo} />
      )}
      <Footer
        fullName={config.fullName}
        description={config.intro}
        socialLinks={config.socialLinks || []}
      />
    </>
  );
};

export default Portfolio;
