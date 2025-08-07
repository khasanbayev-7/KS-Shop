import React from 'react';
import { Crown, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-6">
              <Crown className="h-8 w-8 text-amber-500" />
              <h3 className="text-xl font-bold">Khasanbayev Industries</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Your trusted partner for premium quality products. We deliver excellence in every category, 
              from cutting-edge electronics to sustainable fashion.
            </p>
            <div className="flex space-x-4 pt-4">
              <button className="p-2 bg-slate-800 rounded-lg hover:bg-amber-500 transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-lg hover:bg-amber-500 transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-lg hover:bg-amber-500 transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-lg hover:bg-amber-500 transition-colors duration-200">
                <Youtube className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Contact', 'FAQs', 'Shipping Info', 'Returns', 'Size Guide'].map((link) => (
                <li key={link}>
                  <button className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Categories</h4>
            <ul className="space-y-3">
              {['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Automotive'].map((category) => (
                <li key={category}>
                  <button className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-amber-500" />
                <span className="text-slate-400">123 Commerce St, Business District</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-500" />
                <span className="text-slate-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-500" />
                <span className="text-slate-400">support@khasanbayev.com</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-semibold mb-3">Newsletter</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-slate-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button className="px-6 py-2 bg-amber-500 text-white rounded-r-lg hover:bg-amber-600 transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-center md:text-left">
              © 2025 KS Shop. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <button className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                Privacy Policy
              </button>
              <button className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                Terms of Service
              </button>
              <button className="text-slate-400 hover:text-amber-400 transition-colors duration-200">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};