import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-dark-800/50 border-t border-dark-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">CloudHost</h3>
            <p className="text-dark-400 mb-4">
              Premium VPN, Hosting & VPS solutions for businesses and individuals.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-dark-400">
              <li><a href="/products/vpn" className="hover:text-primary-500 transition-colors">VPN</a></li>
              <li><a href="/products/hosting" className="hover:text-primary-500 transition-colors">Web Hosting</a></li>
              <li><a href="/products/vps" className="hover:text-primary-500 transition-colors">VPS</a></li>
              <li><a href="/products/ssl" className="hover:text-primary-500 transition-colors">SSL Certificates</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-dark-400">
              <li><a href="/about" className="hover:text-primary-500 transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-primary-500 transition-colors">Contact</a></li>
              <li><a href="/blog" className="hover:text-primary-500 transition-colors">Blog</a></li>
              <li><a href="/careers" className="hover:text-primary-500 transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-dark-400">
              <li><a href="/help" className="hover:text-primary-500 transition-colors">Help Center</a></li>
              <li><a href="/status" className="hover:text-primary-500 transition-colors">System Status</a></li>
              <li><a href="/terms" className="hover:text-primary-500 transition-colors">Terms of Service</a></li>
              <li><a href="/privacy" className="hover:text-primary-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-700 mt-12 pt-8 text-center text-dark-400">
          <p>&copy; {new Date().getFullYear()} CloudHost. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
