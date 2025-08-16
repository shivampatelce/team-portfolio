import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import type { Certification } from '@/types/portfolio';
import type { FC } from 'react';

const Certifications: FC<{ certifications: Certification[] }> = ({
  certifications,
}) => {
  return (
    <section
      id="certifications"
      className="py-16 px-4 bg-gray-100"
    >
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <h2 className="text-xl md:text-5xl font-bold mb-6 ">
            Certifications
            <div className="w-20 h-1 bg-black mx-auto mt-4"></div>
          </h2>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Professional certifications that validate my expertise and commitment
          to continuous learning
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-20">
        {certifications.map((cert) => (
          <Card
            key={cert.id}
            className="border border-gray-200 hover:border-black transition-colors duration-200 group"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl font-semibold text-black mb-1">
                    {cert.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 font-medium">
                    {cert.issuer}
                  </CardDescription>
                </div>
                {cert.credentialUrl && (
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors cursor-pointer" />
                )}
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-500">{cert.date}</span>
                <Badge
                  variant="outline"
                  className={`ml-auto text-xs ${
                    cert.status === 'active'
                      ? 'border-black text-black'
                      : 'border-gray-300 text-gray-500'
                  }`}
                >
                  {cert.status === 'active' ? 'Active' : 'Expired'}
                </Badge>
              </div>

              <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                {cert.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-xs bg-gray-100 text-black border-0 hover:bg-black hover:text-white transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center mt-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg">
          <Award className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">
            {certifications.filter((cert) => cert.status === 'active').length}{' '}
            Active Certifications
          </span>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
