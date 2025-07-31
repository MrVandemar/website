import React from 'react';
import { ExternalLink, Github, Cpu, Globe, Zap } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "IoT Sensor Network",
      description: "Embedded C project for a distributed sensor network with real-time data collection and wireless communication.",
      technologies: ["C", "Microcontrollers", "Wireless", "Real-time"],
      category: "Embedded",
      image: "https://images.pexels.com/photos/159201/circuit-circuit-board-resistor-computer-159201.jpeg?auto=compress&cs=tinysrgb&w=800",
      githubUrl: "#",
      liveUrl: "#",
      featured: true
    },
    {
      title: "React Portfolio Website",
      description: "Modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS featuring smooth animations.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Responsive"],
      category: "Frontend",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      githubUrl: "#",
      liveUrl: "#",
      featured: true
    },
    {
      title: "Data Acquisition System",
      description: "High-performance embedded system for industrial data acquisition with custom protocols and error handling.",
      technologies: ["C", "Protocols", "Data Processing", "Industrial"],
      category: "Embedded",
      image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800",
      githubUrl: "#",
      liveUrl: "#",
      featured: false
    },
    {
      title: "Interactive Dashboard",
      description: "Modern web dashboard for monitoring embedded systems with real-time data visualization and controls.",
      technologies: ["React", "Charts", "WebSockets", "API Integration"],
      category: "Frontend",
      image: "https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800",
      githubUrl: "#",
      liveUrl: "#",
      featured: false
    }
  ];

  const ProjectCard: React.FC<{ project: typeof projects[0] }> = ({ project }) => (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${project.featured ? 'lg:col-span-2' : ''}`}>
      <div className="relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
            project.category === 'Embedded' 
              ? 'bg-blue-100 text-blue-800' 
              : 'bg-purple-100 text-purple-800'
          }`}>
            {project.category}
          </span>
        </div>
        {project.featured && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
              Featured
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center space-x-4">
          <a
            href={project.githubUrl}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <Github size={18} className="mr-2" />
            <span className="text-sm">Code</span>
          </a>
          <a
            href={project.liveUrl}
            className="flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-200"
          >
            <ExternalLink size={18} className="mr-2" />
            <span className="text-sm">Live Demo</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my work spanning embedded systems and frontend development
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
          <div className="flex justify-center items-center space-x-4 mb-6">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Cpu className="w-6 h-6 text-blue-600" />
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Globe className="w-6 h-6 text-purple-600" />
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Zap className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            More Projects Coming Soon
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            I'm constantly working on new projects that bridge embedded systems and web development. 
            Stay tuned for more innovative solutions and creative implementations.
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;