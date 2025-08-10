import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Activity, 
  Thermometer, 
  Mic, 
  FileText, 
  Shield,
  Zap,
  Users,
  Clock,
  Target
} from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Activity,
      title: 'Interactive Body Map',
      description: 'Click on any body part to instantly log symptoms with visual feedback and real-time heat mapping.',
      color: 'from-cyan-500 to-blue-500',
      delay: 0.1
    },
    {
      icon: Thermometer,
      title: 'Live Heat Visualization',
      description: 'See your pain and inflammation levels through dynamic heat animations and intensity indicators.',
      color: 'from-red-500 to-orange-500',
      delay: 0.2
    },
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Get intelligent suggestions and clarifying questions to better communicate your symptoms.',
      color: 'from-purple-500 to-pink-500',
      delay: 0.3
    },
    {
      icon: Mic,
      title: 'Voice Input',
      description: 'Describe symptoms naturally using voice commands, converted into structured medical data.',
      color: 'from-emerald-500 to-teal-500',
      delay: 0.4
    },
    {
      icon: FileText,
      title: 'Smart Reports',
      description: 'Generate comprehensive, shareable health reports for your healthcare providers.',
      color: 'from-indigo-500 to-purple-500',
      delay: 0.5
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Your health data is protected with enterprise-grade security and privacy standards.',
      color: 'from-green-500 to-emerald-500',
      delay: 0.6
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: 'Accurate Communication',
      description: 'Reduce miscommunication with visual symptom mapping',
      stat: '85% improvement'
    },
    {
      icon: Clock,
      title: 'Faster Diagnosis',
      description: 'Help doctors understand symptoms quickly',
      stat: '40% faster'
    },
    {
      icon: Users,
      title: 'Better Outcomes',
      description: 'Improved patient-doctor collaboration',
      stat: '92% satisfaction'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900" />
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
            Revolutionary Health
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {' '}Communication
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform how you communicate symptoms to healthcare providers with our 
            advanced visualization and AI-powered analysis platform.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: feature.delay }}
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

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-800/60 to-gray-700/60 backdrop-blur-sm border border-gray-600/30 rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Proven Results
            </h3>
            <p className="text-gray-300 text-lg">
              See the impact NeoMed has on healthcare communication
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-cyan-500/20">
                  <benefit.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{benefit.stat}</div>
                <h4 className="text-lg font-semibold text-cyan-300 mb-2">{benefit.title}</h4>
                <p className="text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;