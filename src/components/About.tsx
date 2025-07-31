import React from 'react';
import { User, Award, Target, Clock } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      number: "10+",
      label: "Years Experience",
      description: "Deep expertise in embedded systems and software development"
    },
    {
      icon: <Target className="w-8 h-8" />,
      number: "50+",
      label: "Projects Delivered",
      description: "Successful implementations across various industries"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      number: "24/7",
      label: "Support Available",
      description: "Dedicated support for critical systems and deployments"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About Rapid Tech Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner for embedded systems, IoT solutions, and high-reliability software development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Richard Terkovic</h3>
                <p className="text-lg text-gray-600">Founder & Lead Consultant</p>
              </div>
            </div>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="text-lg">
                With over a decade of experience in embedded systems and software development, 
                Richard Terkovic founded Rapid Tech Solutions to bridge the gap between complex 
                technical requirements and practical business solutions.
              </p>
              <p>
                Our expertise spans from low-level embedded C programming to cloud-based IoT 
                architectures, ensuring your projects are built on solid foundations with 
                scalable, maintainable code.
              </p>
              <p>
                We specialize in high-reliability systems where failure is not an option, 
                bringing enterprise-grade quality to every project regardless of size.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8">
            <h4 className="text-xl font-bold text-gray-900 mb-6">Why Choose Us?</h4>
            <div className="space-y-4">
              {[
                "Deep embedded systems expertise with modern development practices",
                "Proven track record in mission-critical applications",
                "End-to-end solutions from hardware integration to cloud deployment",
                "Mentorship and knowledge transfer to your team",
                "Rapid prototyping and iterative development approach"
              ].map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">{stat.label}</div>
              <p className="text-gray-600 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;