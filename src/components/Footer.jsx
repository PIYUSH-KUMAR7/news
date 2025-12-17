import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-red-600 text-white px-3 py-2 font-bold text-xl">
                NEWS
              </div>
              <div className="text-white font-bold text-xl">
                CHANNEL
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted source for breaking news, latest updates, and in-depth analysis from across the nation and beyond.
            </p>
          </div>
          
          <div>
            <span className="text-lg font-bold mb-4 block border-b-2 border-red-600 pb-2">Quick Links</span>
            <nav className="space-y-2">
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">About Us</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Contact Us</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Advertise</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Terms of Service</a>
            </nav>
          </div>
          
          <div>
            <span className="text-lg font-bold mb-4 block border-b-2 border-red-600 pb-2">Categories</span>
            <nav className="space-y-2">
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">National</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Bihar</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Patna</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Politics</a>
              <a href="#" className="block text-slate-400 hover:text-red-600 transition-colors text-sm">Business</a>
            </nav>
          </div>
          
          <div>
            <span className="text-lg font-bold mb-4 block border-b-2 border-red-600 pb-2">Contact Info</span>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>123 News Plaza, Patna, Bihar - 800001</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 612 123 4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>contact@newschannel.com</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-8 h-8 bg-slate-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-slate-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-slate-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-slate-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-8 pt-6 text-center">
          <p className="text-slate-400 text-sm">
            © {currentYear} News Channel. All rights reserved. Designed with excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;