import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, User, Send, Globe } from 'lucide-react';
import logo from '../assets/logo.jpeg';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="mb-6 block">
              <img src={logo} alt="AccuOn" className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="text-gray-400 mb-6">
              Empowering industrial enterprises with cutting-edge automation and engineering solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><User size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Send size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Globe size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/#services" className="hover:text-white transition-colors">Process Automation</Link></li>
              <li><Link to="/#services" className="hover:text-white transition-colors">Panel Manufacturing</Link></li>
              <li><Link to="/#services" className="hover:text-white transition-colors">System Integration</Link></li>
              <li><Link to="/#services" className="hover:text-white transition-colors">Turnkey Solutions</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">News & Media</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-accu-red shrink-0" />
                <span>Toronto, ON, Canada<br/>Mumbai, MH, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-accu-red shrink-0" />
                <span>+1 (123) 456-7890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-accu-red shrink-0" />
                <span>info@accuon.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Accuon Technology Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
