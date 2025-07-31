import React from 'react';
import { ChevronDown, Cpu, Zap, Shield } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-6">
            <div className="flex justify-center items-center space-x-4 mb-8">
              <div className="p-4 bg-blue-100 rounded-xl">
                <Cpu className="w-10 h-10 text-blue-600" />
              </div>
              <div className="p-4 bg-indigo-100 rounded-xl">
                <Zap className="w-10 h-10 text-indigo-600" />
              </div>
              <div className="p-4 bg-purple-100 rounded-xl">
                <Shield className="w-10 h-10 text-purple-600" />
              </div>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 leading-tight">
              Rapid Tech Solutions
            </h1>
            
            <p className="text-2xl sm:text-3xl text-blue-600 font-semibold mb-6">
              Expert Software Consulting Services
            </p>
            
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Specializing in embedded systems, IoT solutions, and high-reliability firmware development. 
              From concept to deployment, we deliver robust software solutions that power your business.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={() => onNavigate('services')}
              className="px-10 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
            >
              Our Services
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-10 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 text-lg"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => onNavigate('about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-gray-400 hover:text-gray-600 transition-colors duration-200" />
      </button>
    </section>
  );
};

export default Hero;