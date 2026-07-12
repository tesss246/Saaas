import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'VPN Premium',
    type: 'vpn',
    description: 'Secure and fast VPN service with global servers',
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
    features: [
      '50+ Server Locations',
      'Unlimited Bandwidth',
      'Military-grade Encryption',
      'No Logs Policy',
      '5 Concurrent Connections',
    ],
    popular: true,
  },
  {
    id: 2,
    name: 'Web Hosting Starter',
    type: 'hosting',
    description: 'Perfect for personal websites and blogs',
    monthlyPrice: 4.99,
    yearlyPrice: 49.99,
    features: [
      '1 Website',
      '10 GB NVMe Storage',
      'Free SSL Certificate',
      'Free Domain (1 year)',
      'Email Accounts',
    ],
    popular: false,
  },
  {
    id: 3,
    name: 'VPS Cloud',
    type: 'vps',
    description: 'Powerful virtual private server with root access',
    monthlyPrice: 19.99,
    yearlyPrice: 199.99,
    features: [
      '2 vCPU Cores',
      '4 GB RAM',
      '80 GB NVMe Storage',
      'Full Root Access',
      'Dedicated IP Address',
    ],
    popular: true,
  },
];

const ProductCards = () => {
  return (
    <section className="py-20 bg-dark-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="text-xl text-dark-400 max-w-2xl mx-auto">
            Choose the perfect solution for your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`card relative ${product.popular ? 'border-primary-500/50 shadow-lg shadow-primary-500/10' : ''}`}
            >
              {product.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-dark-400 mb-4">{product.description}</p>
                <div className="flex items-baseline justify-center space-x-2">
                  <span className="text-4xl font-bold gradient-text">${product.monthlyPrice}</span>
                  <span className="text-dark-400">/month</span>
                </div>
                <p className="text-sm text-dark-500 mt-2">or ${product.yearlyPrice}/year (save {Math.round((1 - product.yearlyPrice / (product.monthlyPrice * 12)) * 100)}%)</p>
              </div>

              <ul className="space-y-3 mb-8">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-primary-500 flex-shrink-0" />
                    <span className="text-dark-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/products/${product.id}`}
                className="btn-primary w-full block text-center"
              >
                Get Started <ArrowRight className="inline-block w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCards;
