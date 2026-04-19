import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Years Experience', value: '10+', color: 'text-accu-red' },
  { label: 'Turnkey Projects', value: '60+', color: 'text-accu-blue' },
  { label: 'Commitment to Quality', value: '100%', color: 'text-accu-red' },
  { label: 'Industries Served', value: '6+', color: 'text-accu-blue' },
];

const Stats = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className={`text-4xl font-bold mb-2 ${stat.color}`}>{stat.value}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
