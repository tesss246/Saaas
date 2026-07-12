import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Server, Globe, Lock, Zap, Headphones } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-dark-700/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="w-8 h-8 text-primary-500" />
            <span className="text-2xl font-bold gradient-text">CloudHost</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-dark-300 hover:text-white transition-colors">Products</Link>
            <Link to="/pricing" className="text-dark-300 hover:text-white transition-colors">Pricing</Link>
            <Link to="/features" className="text-dark-300 hover:text-white transition-colors">Features</Link>
            <Link to="/contact" className="text-dark-300 hover:text-white transition-colors">Contact</Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to="/login" className="btn-secondary">Login</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
