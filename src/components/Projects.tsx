import React from 'react';
import { CheckCircle, ArrowRight, Cpu, Cloud, Shield, Zap } from 'lucide-react';

const Projects: React.FC = () => {
  const capabilities = [
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Embedded Systems Expertise",
      items: [
        "ESP32, RTOS, Embedded C development",
        "Python integration for system control",
        "SPI, I2C, MQTT protocol implementation",
        "Work within tight RAM constraints",
        "Hardware family migration support"
      ]
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "IoT & Cloud Integration",
      items: [
        "Migration from Google IoT to AWS IoT",
        "240V mains data measurement and collection",
        "Telemetry systems for poor signal conditions",
        "Cloud-to-device communication protocols",
        "Edge computing implementations"
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "High-Reliability Systems",
      items: [
        "Mission-critical firmware development",
        "Event-driven real-time systems with QP/C",
        "CAN, CANopen, UART communication",
        "Fault detection and recovery mechanisms",
        "Safety-critical application development"
      ]
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Development & Operations",
      items: [
        "Build system refactoring and GitLab CI/CD",
        "Automated regression testing frameworks",
        "Java simulation for synthetic testing",
        "C++ maintenance software development",
        "24/7 production support and monitoring"
      ]
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Discovery & Analysis",
      description: "We analyze your requirements, existing systems, and technical constraints to develop a comprehensive project roadmap."
    },
    {
      number: "02",
      title: "Architecture & Design",
      description: "Create robust system architecture with detailed technical specifications, ensuring scalability and maintainability."
    },
    {
      number: "03",
      title: "Development & Testing",
      description: "Implement solutions using best practices, with comprehensive testing including automated regression and hardware validation."
    },
    {
      number: "04",
      title: "Deployment & Support",
      description: "Deploy systems with full documentation, team training, and ongoing support for production environments."
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Our Capabilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions spanning embedded systems, IoT integration, and high-reliability software development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg mr-4">
                  {capability.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{capability.title}</h3>
              </div>
              <div className="space-y-3">
                {capability.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Featured Success Story</h3>
            <p className="text-blue-100 text-lg">Real-time software for warehouse goods-picking robots</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Technical Implementation</h4>
              <div className="space-y-2 text-blue-100">
                <p>• High-reliability firmware using Embedded C</p>
                <p>• Event-driven real-time system with QP/C framework</p>
                <p>• Mass deployment across entire robot fleet</p>
                <p>• Driver logic for actuators and sensors</p>
                <p>• CAN, CANopen, UART communication protocols</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support & Maintenance</h4>
              <div className="space-y-2 text-blue-100">
                <p>• Synthetic testing with Java simulation</p>
                <p>• Automated regression testing framework</p>
                <p>• C++ maintenance software development</p>
                <p>• 24/7 production support and monitoring</p>
                <p>• Hardware fault investigation and software fixes</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Process</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-8">
                    <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            From concept to deployment, we provide end-to-end solutions for your embedded systems and IoT needs. 
            Let's discuss how we can help bring your vision to life.
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;