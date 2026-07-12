import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Server, Globe, Lock, Zap, Headphones } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'DDoS Protection',
    description: 'Advanced DDoS protection to keep your services online 24/7',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: '99.9% Uptime',
    description: 'Guaranteed uptime with redundant infrastructure',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Servers located worldwide for optimal performance',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Lock,
    title: 'SSL Encryption',
    description: 'Free SSL certificates with every hosting plan',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Server,
    title: 'NVMe Storage',
    description: 'Ultra-fast NVMe SSDs for blazing fast performance',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock expert support via chat and ticket',
    color: 'from-indigo-500 to-violet-500',
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="gradient-text">CloudHost?</span>
          </h2>
          <p className="text-xl text-dark-400 max-w-2xl mx-auto">
            We provide enterprise-grade infrastructure with consumer-friendly pricing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card group"
            >
              <div className={`w-14 h-14 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-dark-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
