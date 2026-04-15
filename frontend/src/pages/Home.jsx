import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/ServicesCards';
import { newsAPI, clientsAPI } from '../services/api';
import demoNews from '../data/demoNews';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

const Home = () => {
  const [news, setNews] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const newsRes = await newsAPI.getAll();
        if (newsRes.data && newsRes.data.length > 0) {
          setNews(newsRes.data.slice(0, 3));
        } else {
          setNews(demoNews);
        }
        const clientsRes = await clientsAPI.getAll();
        setClients(clientsRes.data);
      } catch (err) {
        // Backend not available — use demo data
        setNews(demoNews);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="overflow-hidden">
      <Hero />
      <Stats />
      
      {/* What We Do Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
               >
                 <img 
                   src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                   alt="Accuon Team Collaborating"
                   className="rounded-2xl shadow-2xl relative z-10 w-full h-auto"
                 />
                 <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accu-blue rounded-2xl" style={{ zIndex: 0 }} />
               </motion.div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-accu-blue font-bold tracking-wider uppercase text-sm mb-3">Who We Are</h2>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">Innovative Technology Partner for Scale-ups and Enterprises</h3>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Accuon delivers end-to-end technology solutions that empower businesses to innovate and thrive in an increasingly complex digital landscape. From robust cybersecurity to seamless cloud integration, we are your trusted partner in digital excellence.
              </p>
              <ul className="space-y-4 mb-8">
                {['Security-First Architecture', 'Global Delivery Network', 'Enterprise-Grade Compliance', 'Elite Team of Experts'].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-gray-700 font-medium">
                    <span className="w-6 h-6 bg-accu-red/10 text-accu-red rounded-full flex items-center justify-center text-xs">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-secondary inline-block">Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>

      <Services />

      {/* Clients Carousel */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-xl font-semibold text-gray-400">Trusted by Global Leaders</h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
             {clients.length > 0 ? clients.map(client => (
               <img key={client._id} src={client.logo || "https://via.placeholder.com/150"} alt={client.name} className="h-12 w-auto" />
             )) : (
               <>
                 <div className="text-2xl font-black text-gray-400">GOOGLE</div>
                 <div className="text-2xl font-black text-gray-400">MICROSOFT</div>
                 <div className="text-2xl font-black text-gray-400">AMAZON</div>
                 <div className="text-2xl font-black text-gray-400">ADOBE</div>
                 <div className="text-2xl font-black text-gray-400">CISCO</div>
               </>
             )}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-accu-red font-bold tracking-wider uppercase text-sm mb-3">Insights</h2>
              <h3 className="text-4xl font-bold text-gray-900">Latest from Accuon Pulse</h3>
            </div>
            <button className="hidden md:flex items-center space-x-2 text-accu-blue font-bold hover:text-accu-red transition-colors">
              <span>View All News</span>
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.article 
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <Link to={`/news/${item._id}`}>
                  <div className="rounded-2xl overflow-hidden mb-6 relative">
                    <img 
                      src={item.image || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400&h=250'} 
                      alt={item.title} 
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-accu-blue">
                      {item.category || 'Cybersecurity'}
                    </div>
                  </div>
                  <div className="flex items-center text-gray-400 text-sm mb-3">
                    <Calendar size={14} className="mr-2" />
                    <span>{new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-accu-red transition-colors leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 line-clamp-2 mb-4">
                    {item.content}
                  </p>
                  <div className="flex items-center text-accu-blue font-bold text-sm group-hover:underline">
                    Read More <ArrowRight size={16} className="ml-1" />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
