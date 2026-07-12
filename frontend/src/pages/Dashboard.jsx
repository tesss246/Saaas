import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { servicesAPI } from '../api';
import { Server, Shield, Globe, Activity, Clock, CreditCard } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await servicesAPI.getAll();
      setServices(response.data.data || []);
    } catch (error) {
      console.error('Failed to load services:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-500 bg-green-500/10';
      case 'pending': return 'text-yellow-500 bg-yellow-500/10';
      case 'suspended': return 'text-red-500 bg-red-500/10';
      default: return 'text-dark-400 bg-dark-700';
    }
  };

  const getServiceIcon = (type) => {
    switch (type) {
      case 'vpn': return Shield;
      case 'hosting': return Globe;
      case 'vps': return Server;
      default: return Activity;
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="bg-dark-800/50 border-b border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-dark-400">Welcome back, {user?.name}</p>
            </div>
            <button onClick={logout} className="btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-primary-500/10 flex items-center justify-center">
                <Server className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Active Services</p>
                <p className="text-2xl font-bold">{services.filter(s => s.status === 'active').length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Activity className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Total Orders</p>
                <p className="text-2xl font-bold">{services.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Monthly Spend</p>
                <p className="text-2xl font-bold">$0.00</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services List */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Your Services</h2>
            <a href="/products" className="btn-primary text-sm">Add New Service</a>
          </div>

          {loading ? (
            <div className="text-center py-12 text-dark-400">Loading...</div>
          ) : services.length === 0 ? (
            <div className="text-center py-12">
              <Server className="w-16 h-16 text-dark-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No services yet</h3>
              <p className="text-dark-400 mb-6">Get started by purchasing your first service</p>
              <a href="/products" className="btn-primary">Browse Products</a>
            </div>
          ) : (
            <div className="space-y-4">
              {services.map((service) => {
                const Icon = getServiceIcon(service.type);
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center justify-between p-4 bg-dark-800/50 rounded-lg border border-dark-700 hover:border-primary-500/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{service.product?.name || service.type.toUpperCase()}</h3>
                        <p className="text-sm text-dark-400 capitalize">{service.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(service.status)}`}>
                        {service.status}
                      </span>
                      <button className="btn-secondary text-sm">Manage</button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
