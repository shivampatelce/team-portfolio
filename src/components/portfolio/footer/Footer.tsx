import type { SocialLinks } from '@/types/portfolio';
import { Github, Linkedin, Mail, Twitter, ExternalLink } from 'lucide-react';
import type { FC } from 'react';

const Footer: FC<{
  fullName: string;
  description: string;
  socialLinks: SocialLinks[];
}> = ({ fullName, description, socialLinks }) => {
  const getIconForSocialLink = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('github')) return Github;
    if (lowerName.includes('linkedin')) return Linkedin;
    if (lowerName.includes('twitter') || lowerName.includes('x'))
      return Twitter;
    if (lowerName.includes('email') || lowerName.includes('mail')) return Mail;
    return ExternalLink;
  };

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-black mb-4">{fullName}</h3>
            <p className="text-gray-600 mb-4 max-w-md leading-relaxed">
              {description}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Available for new opportunities</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-black mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-black transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-black mb-4">Connect</h4>
            <div className="flex flex-col space-y-3">
              {socialLinks.map((social) => {
                const IconComponent = getIconForSocialLink(social.name);
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-gray-600 hover:text-black transition-colors duration-200 text-sm group"
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{social.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:border-black hover:text-black transition-colors duration-200 text-sm"
          >
            <span>Back to Top</span>
            <div className="w-2 h-2 border-l-2 border-b-2 border-gray-400 rotate-[135deg] group-hover:border-black transition-colors duration-200"></div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
