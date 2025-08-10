import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Shield, Users, Target, Zap } from 'lucide-react';

const AboutSection: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms analyze your symptoms and provide intelligent insights.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Heart,
      title: 'Patient-Centered Design',
      description: 'Built with empathy and understanding of patient needs for better healthcare communication.',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Your health data is protected with enterprise-grade security and privacy standards.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Better Collaboration',
      description: 'Improve communication between patients and healthcare providers for better outcomes.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Target,
      title: 'Precise Mapping',
      description: 'Interactive body mapping with precise symptom localization and severity tracking.',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Zap,
      title: 'Real-Time Updates',
      description: 'Live symptom tracking with instant visualization and dynamic heat mapping.',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-emerald-500/5" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {' '}NeoMed
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing healthcare communication by bridging the gap between patients 
            and healthcare providers through advanced visualization technology and AI-powered insights.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-800/60 to-gray-700/60 backdrop-blur-sm border border-gray-600/30 rounded-3xl p-8 md:p-12 mb-16"
        >
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
              Every year, millions of patients struggle to accurately communicate their symptoms to healthcare 
              providers, leading to misdiagnosis, delayed treatment, and unnecessary suffering. NeoMed was 
              created to solve this critical problem by providing an intuitive, visual platform that transforms 
              how patients describe their health concerns.
            </p>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 h-full hover:bg-gray-700/40 transition-all duration-300 hover:border-cyan-500/30">
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-12">Proven Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '85%', label: 'Improvement in symptom communication accuracy' },
              { number: '40%', label: 'Faster diagnosis and treatment planning' },
              { number: '92%', label: 'Patient satisfaction rate' },
              { number: '50K+', label: 'Healthcare professionals using NeoMed' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-cyan-400 mb-2">{stat.number}</div>
                <p className="text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;