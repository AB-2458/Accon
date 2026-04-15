import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Cloud, Cpu, BarChart, Lock, Globe } from 'lucide-react';

const services = [
  {
    title: 'Cybersecurity',
    desc: 'Protecting your digital assets with advanced threat detection and mitigation strategies.',
    icon: <Shield className="w-8 h-8 text-accu-red" />,
  },
  {
    title: 'Cloud Solutions',
    desc: 'Scalable, secure cloud infrastructure designed for modern enterprise performance.',
    icon: <Cloud className="w-8 h-8 text-accu-blue" />,
  },
  {
    title: 'Tech Consulting',
    desc: 'Strategic guidance to align technology with your business objectives and growth.',
    icon: <Cpu className="w-8 h-8 text-accu-red" />,
  },
  {
    title: 'Data Analytics',
    desc: 'Transforming raw data into actionable insights to drive informed decision making.',
    icon: <BarChart className="w-8 h-8 text-accu-blue" />,
  },
  {
    title: 'Identity Access',
    desc: 'Managing secure access to resources across your entire global infrastructure.',
    icon: <Lock className="w-8 h-8 text-accu-red" />,
  },
  {
    title: 'Digital Workspace',
    desc: 'Empowering remote and hybrid teams with collaborative, secure digital environments.',
    icon: <Globe className="w-8 h-8 text-accu-blue" />,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-accu-red font-bold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">Driving Global Innovation</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive suite of technology solutions designed to secure and accelerate your business digital journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accu-red/5 transition-colors">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-accu-blue transition-colors">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
