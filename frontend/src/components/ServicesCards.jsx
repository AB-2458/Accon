import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Cpu, HardDrive, Zap, Gauge, Factory } from 'lucide-react';

const services = [
  {
    title: 'Process Automation',
    desc: 'Robust PLC, SCADA, HMI, and DCS frameworks that modernize workflows and minimize downtime.',
    icon: <Cpu className="w-8 h-8 text-accu-red" />,
  },
  {
    title: 'Control Panel Manufacturing',
    desc: 'Custom-manufactured MCC, PCC, VFD, and Relay panels built for demanding conditions.',
    icon: <HardDrive className="w-8 h-8 text-accu-blue" />,
  },
  {
    title: 'System Integration',
    desc: 'Expert PLC programming and bespoke SCADA/HMI application development for cohesive architectures.',
    icon: <Settings className="w-8 h-8 text-accu-red" />,
  },
  {
    title: 'Electrical Solutions',
    desc: 'End-to-end High Tension (HT) and Low Tension (LT) electrical designs and flawless installation.',
    icon: <Zap className="w-8 h-8 text-accu-blue" />,
  },
  {
    title: 'Specialized Instrumentation',
    desc: 'Comprehensive instrumentation engineering spanning design, accurate calibration, and precise installation.',
    icon: <Gauge className="w-8 h-8 text-accu-red" />,
  },
  {
    title: 'Turnkey Engineering',
    desc: 'From initial feasibility consultations and planning to end-to-end execution and seamless handover.',
    icon: <Factory className="w-8 h-8 text-accu-blue" />,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-accu-red font-bold tracking-wider uppercase text-sm mb-3">Our Capabilities</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Solutions for Modern Industries</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From conceptual design to final commissioning, our high-performance engineering suites optimize your infrastructure to guarantee operational continuity and scalability.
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
