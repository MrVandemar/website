import React from 'react';
import { Cpu, Code, Database, Globe, Wrench, Zap } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Embedded Systems",
      color: "bg-blue-100 text-blue-600",
      skills: [
        { name: "C Programming", level: 95 },
        { name: "Microcontrollers", level: 90 },
        { name: "Real-time Systems", level: 85 },
        { name: "Hardware Interfaces", level: 88 },
        { name: "Embedded Linux", level: 80 }
      ]
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Frontend Development",
      color: "bg-purple-100 text-purple-600",
      skills: [
        { name: "JavaScript/TypeScript", level: 85 },
        { name: "React", level: 80 },
        { name: "HTML/CSS", level: 90 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Responsive Design", level: 88 }
      ]
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Development Tools",
      color: "bg-green-100 text-green-600",
      skills: [
        { name: "Git/Version Control", level: 90 },
        { name: "Debugging Tools", level: 95 },
        { name: "Testing Frameworks", level: 75 },
        { name: "Build Systems", level: 80 },
        { name: "IDE/Editors", level: 92 }
      ]
    }
  ];

  const SkillBar: React.FC<{ skill: { name: string; level: number } }> = ({ skill }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">{skill.name}</span>
        <span className="text-xs text-gray-500">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive toolkit spanning embedded systems and modern web development
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-lg ${category.color} mr-4`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar key={skillIndex} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Additional Technologies & Concepts
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Database className="w-8 h-8" />, name: "Databases", items: ["SQL", "NoSQL", "Data Modeling"] },
              { icon: <Globe className="w-8 h-8" />, name: "Web Technologies", items: ["REST APIs", "WebSockets", "PWAs"] },
              { icon: <Zap className="w-8 h-8" />, name: "Performance", items: ["Optimization", "Profiling", "Memory Management"] },
              { icon: <Wrench className="w-8 h-8" />, name: "Methodologies", items: ["Agile", "TDD", "Code Review"] }
            ].map((tech, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                  {tech.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{tech.name}</h4>
                <div className="space-y-1">
                  {tech.items.map((item, itemIndex) => (
                    <span key={itemIndex} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full mr-1 mb-1">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;