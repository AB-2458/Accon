import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-accu-red/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-accu-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-accu-red/10 text-accu-red rounded-full text-sm font-semibold mb-6">
              <ShieldCheck size={16} />
              <span>Industrial Engineering & Automation Solutions</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Empowering <span className="text-accu-blue">Industry</span> Through Intelligent <span className="text-accu-red">Automation</span>.
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg">
              Deliver operational excellence with state-of-the-art process automation, integrated systems, and turnkey engineering solutions built for the future of industry.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="btn-primary py-4 px-8 text-lg flex items-center justify-center space-x-2 shadow-xl hover:-translate-y-1 transform transition-all">
                <span>Explore Solutions</span>
                <ArrowRight size={20} />
              </button>
              <button className="bg-white text-accu-blue border-2 border-accu-blue py-4 px-8 text-lg rounded-md font-medium hover:bg-accu-blue hover:text-white transition-all">
                Our Expertise
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
               <img 
                 src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" 
                 alt="Industrial Automation" 
                 className="w-full h-auto"
               />
            </div>
            
            {/* Decals */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accu-red/10 rounded-full blur-xl animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accu-blue/10 rounded-full blur-xl animate-pulse delay-700" />
            
            <div className="absolute top-1/2 -right-12 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden md:block">
              <div className="flex items-center space-x-3 text-accu-blue">
                <Globe size={24} />
                <div>
                  <div className="text-xl font-bold">15+</div>
                  <div className="text-xs text-gray-500">Countries Served</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
