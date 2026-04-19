import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Award, Globe, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-gray-900 mb-6"
          >
            Engineering Trust in the <span className="text-accu-red">Industrial Sector</span>
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Accon is a trusted industrial engineering and automation partner. We blend deep technical domain expertise with an intimate understanding of complex operational demands.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
               whileInView={{ opacity: 1, x: 0 }}
               initial={{ opacity: 0, x: -50 }}
               viewport={{ once: true }}
               className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accu-red/5 rounded-full -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150 duration-700" />
              <div className="w-16 h-16 bg-accu-red/10 rounded-2xl flex items-center justify-center mb-8 text-accu-red">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-gray-900">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower industrial enterprises by providing robust, safe, and scalable engineering and automation solutions that drive operational continuity and maximum ROI.
              </p>
            </motion.div>

            <motion.div 
               whileInView={{ opacity: 1, x: 0 }}
               initial={{ opacity: 0, x: 50 }}
               viewport={{ once: true }}
               className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accu-blue/5 rounded-full -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150 duration-700" />
              <div className="w-16 h-16 bg-accu-blue/10 rounded-2xl flex items-center justify-center mb-8 text-accu-blue">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-gray-900">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the industry's most trusted partner for engineering-led transformation, setting the benchmark for precision in industrial automation and system integration.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* History/Timeline Placeholder */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-accu-red font-bold tracking-wider uppercase text-sm mb-3">Our Journey</h2>
            <h3 className="text-4xl font-bold">A Decade of Excellence</h3>
          </div>
          
          <div className="relative space-y-12">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-800 hidden md:block" />
            
            {[
              { year: '2014', title: 'Founding', desc: 'Starting as a specialized control panel manufacturing unit.' },
              { year: '2017', title: 'Automation Division', desc: 'Expanded into full-scale PLC, SCADA, and DCS system integration.' },
              { year: '2020', title: 'Turnkey Excellence', desc: 'Delivered our 50th successful turnkey project across core industries.' },
              { year: '2024', title: 'Innovation Milestone', desc: 'Recognized as a premier engineering partner for complex industrial challenges.' },
            ].map((milestone, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/2 p-4" />
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-accu-red rounded-full hidden md:block" />
                <div className="md:w-1/2 p-8 bg-gray-800 rounded-2xl md:mx-4 shadow-lg">
                  <span className="text-accu-red font-bold text-xl">{milestone.year}</span>
                  <h4 className="text-xl font-bold mt-2 mb-3">{milestone.title}</h4>
                  <p className="text-gray-400">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence & Certs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold mb-8">Global Delivery, <span className="text-accu-blue">Local Expertise</span></h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                With a strong presence in North America and Asia-Pacific, we provide 24/7 support and delivery capabilities to our clients worldwide.
              </p>
              <div className="grid grid-cols-2 gap-6">
                 <div className="p-6 bg-gray-50 rounded-xl">
                    <Globe className="text-accu-red mb-3" />
                    <h5 className="font-bold">North America</h5>
                    <p className="text-sm text-gray-500">Regional HQ: Toronto, CA</p>
                 </div>
                 <div className="p-6 bg-gray-50 rounded-xl">
                    <Globe className="text-accu-blue mb-3" />
                    <h5 className="font-bold">Asia Pacific</h5>
                    <p className="text-sm text-gray-500">Regional HQ: Mumbai, IN</p>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-8">
              <motion.div 
                 whileHover={{ scale: 1.05 }}
                 className="p-8 border-2 border-gray-100 rounded-2xl flex flex-col items-center text-center"
              >
                <Award size={48} className="text-accu-red mb-4" />
                <h6 className="font-bold">ISO 9001</h6>
                <p className="text-xs text-gray-400">Quality Management System</p>
              </motion.div>
              <motion.div 
                 whileHover={{ scale: 1.05 }}
                 className="p-8 border-2 border-gray-100 rounded-2xl flex flex-col items-center text-center"
              >
                <ShieldCheck size={48} className="text-accu-blue mb-4" />
                <h6 className="font-bold">Safety First</h6>
                <p className="text-xs text-gray-400">Zero LTI Audited</p>
              </motion.div>
              <motion.div 
                 whileHover={{ scale: 1.05 }}
                 className="p-8 border-2 border-gray-100 rounded-2xl flex flex-col items-center text-center"
              >
                <Award size={48} className="text-accu-blue mb-4" />
                <h6 className="font-bold">IEC 61439</h6>
                <p className="text-xs text-gray-400">Control Panel Standards</p>
              </motion.div>
              <motion.div 
                 whileHover={{ scale: 1.05 }}
                 className="p-8 border-2 border-gray-100 rounded-2xl flex flex-col items-center text-center"
              >
                <ShieldCheck size={48} className="text-accu-red mb-4" />
                <h6 className="font-bold">Industrial Grade</h6>
                <p className="text-xs text-gray-400">Hazardous Area Compliance</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
