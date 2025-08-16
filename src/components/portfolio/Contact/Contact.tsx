import type { FC } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Mail, Phone, Copy, ExternalLink } from 'lucide-react';
import type { ContactInfo } from '@/types/portfolio';

const Contact: FC<{ contactInfo: ContactInfo[] }> = ({ contactInfo }) => {
  const getIconAndActionIcon = (title: string) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('location') || lowerTitle.includes('address')) {
      return { icon: MapPin, actionIcon: ExternalLink };
    } else if (lowerTitle.includes('email')) {
      return { icon: Mail, actionIcon: Mail };
    } else if (lowerTitle.includes('phone') || lowerTitle.includes('number')) {
      return { icon: Phone, actionIcon: Phone };
    }
    return { icon: Mail, actionIcon: ExternalLink }; // default fallback
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text.replace(/\n/g, ', '));
    // You could add a toast notification here
    console.log(`${type} copied to clipboard`);
  };

  return (
    <section
      id="contact"
      className="py-16 px-4 max-w-6xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-5xl font-bold mb-6 ">
          Contact Me
          <div className="w-20 h-1 bg-black mx-auto mt-4"></div>
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Let's connect and discuss opportunities. Feel free to reach out
          through any of the following channels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {contactInfo.map((contact, index) => {
          const { icon: IconComponent, actionIcon: ActionIcon } =
            getIconAndActionIcon(contact.title);

          return (
            <Card
              key={`contact-${index}`}
              className="border border-gray-200 hover:border-black transition-all duration-200 group cursor-pointer"
            >
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 border border-gray-200 rounded-full group-hover:border-black group-hover:bg-black transition-all duration-200">
                    <IconComponent className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-black mb-3">
                  {contact.title}
                </h3>

                <div className="text-gray-700 mb-6 leading-relaxed whitespace-pre-line">
                  {contact.value}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <a
                    href={contact.href}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 text-sm"
                  >
                    <ActionIcon className="w-4 h-4" />
                    {contact.action}
                  </a>

                  <button
                    onClick={() =>
                      copyToClipboard(contact.value, contact.title)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:border-black hover:text-black transition-colors duration-200 text-sm"
                  >
                    <Copy className="w-4 h-4" />
                    Copy
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-lg bg-gray-50">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">
            Available for new opportunities
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
