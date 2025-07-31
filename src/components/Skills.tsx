import React from 'react';
import { Cpu, Cloud, Cog, Shield, Zap, Code } from 'lucide-react';

const Skills: React.FC = () => {
  const serviceAreas = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Embedded Systems",
      color: "bg-blue-100 text-blue-600",
      technologies: [
        "ESP32 & Microcontroller Programming",
        "Real-Time Operating Systems (RTOS)",
        "Embedded C & Low-Level Programming",
        "SPI, I2C, UART Communication Protocols",
        "Hardware Integration & Driver Development",
        "Memory-Constrained System Optimization"
      ]
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "IoT & Cloud Solutions",
      color: "bg-indigo-100 text-indigo-600",
      technologies: [
        "MQTT Protocol Implementation",
        "AWS IoT & Google IoT Migration",
        "Telemetry Systems for Poor Signal Conditions",
        "240V Mains Data Measurement & Collection",
        "Cloud-to-Device Communication",
        "Edge Computing Solutions"
      ]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "High-Reliability Systems",
      color: "bg-purple-100 text-purple-600",
      technologies: [
        "Mission-Critical Firmware Development",
        "Event-Driven Real-Time Systems",
        "QP/C Framework Implementation",
        "CAN & CANopen Communication",
        "Fault-Tolerant System Design",
        "Safety-Critical Applications"
      ]
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: "System Integration",
      color: "bg-green-100 text-green-600",
      technologies: [
        "Hardware Family Migration Support",
        "Build System Refactoring",
        "GitLab CI/CD Pipeline Setup",
        "New Hardware Integration",
        "Legacy System Modernization",
        "Cross-Platform Development"
      ]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Testing & Validation",
      color: "bg-yellow-100 text-yellow-600",
      technologies: [
        "Automated Regression Testing",
        "Synthetic Testing with Java Simulation",
        "Hardware-in-the-Loop Testing",
        "Production Data Analysis",
        "Quality Assurance Frameworks",
        "Performance Optimization"
      ]
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Development & Support",
      color: "bg-red-100 text-red-600",
      technologies: [
        "Python & Data Analysis (Pandas, SQL)",
        "C++ Maintenance Software",
        "Junior Engineer Mentorship",
        "24/7 Production Support",
        "Code Review & Best Practices",
        "Technical Documentation"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive software consulting services tailored to your embedded systems and IoT needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {serviceAreas.map((area, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <div className={`p-4 rounded-xl ${area.color} mr-4`}>
                  {area.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{area.title}</h3>
              </div>
              <div className="space-y-3">
                {area.technologies.map((tech, techIndex) => (
                  <div key={techIndex} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Featured Project: Warehouse Robotics Fleet
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Real-Time Control System</h4>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>High-reliability firmware using Embedded C and event-driven architecture</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>QP/C framework for robust real-time performance</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Mass deployment across entire robot fleet</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">System Integration</h4>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Driver logic for actuators and sensors</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>CAN, CANopen, and UART communication protocols</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Comprehensive testing and validation framework</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;