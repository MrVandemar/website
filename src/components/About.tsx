import React from 'react';
import { Cpu, Code, Target, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Embedded Systems Expert",
      description: "Years of experience in embedded C programming, working with microcontrollers, real-time systems, and hardware interfaces."
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Frontend Transition",
      description: "Applying systems thinking and attention to detail from embedded development to create robust web applications."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Problem Solver",
      description: "Strong analytical skills developed through debugging complex embedded systems, now applied to web development challenges."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Continuous Learner",
      description: "Passionate about learning new technologies and staying current with modern web development practices and frameworks."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bridging the gap between hardware and software with a unique perspective 
            on building reliable, efficient solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">My Journey</h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                My career began in the world of embedded systems, where precision and efficiency 
                aren't just nice-to-haves—they're essential. Working with embedded C taught me 
                to think about every byte of memory, every CPU cycle, and every edge case that 
                could potentially break a system.
              </p>
              <p>
                This meticulous approach to problem-solving naturally led me to web development. 
                I discovered that the same attention to detail that makes embedded systems reliable 
                can create web applications that are not only beautiful but also performant and 
                maintainable.
              </p>
              <p>
                Now, I'm channeling my systems programming background into modern frontend 
                development, bringing a unique perspective that combines low-level precision 
                with high-level user experience design.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
            <div className="grid grid-cols-2 gap-6">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div className="text-blue-600 mb-3">
                    {highlight.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                    {highlight.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What I Bring to Frontend Development
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Systems Thinking</h4>
              <p className="text-gray-600 text-sm">
                Understanding how all pieces fit together, from data flow to user interactions.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Performance Focus</h4>
              <p className="text-gray-600 text-sm">
                Optimizing for speed and efficiency, ensuring smooth user experiences.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Problem Solving</h4>
              <p className="text-gray-600 text-sm">
                Debugging complex issues with a methodical, analytical approach.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;