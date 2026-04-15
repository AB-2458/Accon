import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import demoNews from '../data/demoNews';

const NewsDetail = () => {
  const { id } = useParams();
  const article = demoNews.find(n => n._id === id);

  if (!article) {
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <Link to="/" className="text-accu-blue font-bold hover:underline">← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-3 py-1 bg-accu-red text-white text-xs font-bold rounded-full mb-4">
              {article.category}
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-bold text-white leading-tight"
            >
              {article.title}
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Meta */}
        <div className="flex items-center space-x-6 text-gray-500 mb-12 pb-8 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <Calendar size={16} />
            <span className="text-sm font-medium">{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Tag size={16} />
            <span className="text-sm font-medium">{article.category}</span>
          </div>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg max-w-none"
        >
          {article.fullContent.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="text-gray-700 text-lg leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* Back Link */}
        <div className="mt-16 pt-8 border-t border-gray-100">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-accu-blue font-bold hover:text-accu-red transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
