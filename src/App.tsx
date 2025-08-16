import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import TEAM from './const/team';
import { useNavigate } from 'react-router';

function App() {
  const navigate = useNavigate();
  const teamMembers = [
    {
      name: 'Shivam Patel',
      role: 'Full Stack Developer',
      image: `/assets/${TEAM.SHIVAM}.png`,
      expertise: 'React, Node.js, Database Design',
      handleKnowMore: () => {
        navigate(`/portfolio/${TEAM.SHIVAM}`);
      },
    },
    {
      name: 'Yash Khokhar',
      role: 'Full Stack Developer',
      image: `/assets/${TEAM.YASH}.png`,
      expertise: 'JavaScript, Python, Cloud Solutions',
      handleKnowMore: () => {
        navigate(`/portfolio/${TEAM.YASH}`);
      },
    },
    {
      name: 'Jexa Patel',
      role: 'Full Stack Developer',
      image: `/assets/${TEAM.JEXA}.png`,
      expertise: 'UI/UX, Frontend, API Integration',
      handleKnowMore: () => {
        navigate(`/portfolio/${TEAM.JEXA}`);
      },
    },
    {
      name: 'Ayushriba Jadeja',
      role: 'Full Stack Developer',
      image: `/assets/${TEAM.AYUSHRIBA}.png`,
      expertise: 'Backend, DevOps, System Architecture',
      handleKnowMore: () => {
        navigate(`/portfolio/${TEAM.AYUSHRIBA}`);
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="bg-black text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold mb-6">Meet Our Team</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            We are a passionate group of full-stack developers dedicated to
            creating innovative digital solutions. Each team member brings
            unique skills and expertise to deliver exceptional results for our
            clients.
          </p>
          <div className="w-32 h-1 bg-white mx-auto"></div>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-black mb-8">Our Expertise</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Our team specializes in modern web technologies, creating scalable
            applications that drive business growth. From concept to deployment,
            we handle every aspect of development with precision and creativity.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
              <h3 className="font-bold text-xl mb-3 text-black">
                Frontend Excellence
              </h3>
              <p className="text-gray-600">
                Modern React applications with responsive design and smooth user
                experiences.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
              <h3 className="font-bold text-xl mb-3 text-black">
                Backend Power
              </h3>
              <p className="text-gray-600">
                Robust server-side solutions with scalable architectures and
                secure APIs.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
              <h3 className="font-bold text-xl mb-3 text-black">
                Full-Stack Solutions
              </h3>
              <p className="text-gray-600">
                End-to-end development services from database design to user
                interface.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">
              The Developers
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get to know the talented individuals behind our success. Click
              "Know More" to explore each developer's portfolio, projects, and
              expertise.
            </p>
            <div className="w-24 h-1 bg-black mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="border-2 border-black shadow-none hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white group"
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <div className="relative">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-32 h-32 rounded-full mx-auto border-4 border-black object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-black mb-2">
                      {member.name}
                    </h3>
                    <p className="text-gray-600 font-medium mb-2">
                      {member.role}
                    </p>
                    <p className="text-sm text-gray-500">{member.expertise}</p>
                  </div>

                  <Button
                    variant="outline"
                    className="border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 font-semibold px-8 py-2 group-hover:scale-105"
                    onClick={member.handleKnowMore}
                  >
                    View Portfolio
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
