import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Brain, 
  FileText, 
  Mic, 
  Thermometer, 
  Shield,
  Users,
  Clock,
  Target,
  Zap,
  Heart,
  Phone
} from 'lucide-react';

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: Activity,
      title: 'Interactive Body Mapping',
      description: 'Click on any body part to instantly log symptoms with visual feedback and real-time heat mapping.',
      features: ['3D body visualization', 'Real-time symptom tracking', 'Heat intensity mapping', 'Multi-symptom support'],
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Get intelligent suggestions and clarifying questions to better communicate your symptoms.',
      features: ['Smart symptom analysis', 'Medical question generation', 'Pattern recognition', 'Personalized insights'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FileText,
      title: 'Smart Health Reports',
      description: 'Generate comprehensive, shareable health reports for your healthcare providers.',
      features: ['Detailed symptom summaries', 'Visual pain maps', 'Timeline tracking', 'PDF export'],
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Mic,
      title: 'Voice Input System',
      description: 'Describe symptoms naturally using voice commands, converted into structured medical data.',
      features: ['Natural language processing', 'Voice-to-text conversion', 'Medical terminology mapping', 'Multi-language support'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Shield,
      title: 'HIPAA Compliance',
      description: 'Your health data is protected with enterprise-grade security and privacy standards.',
      features: ['End-to-end encryption', 'Secure data storage', 'Privacy controls', 'Audit trails'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Phone,
      title: 'Telemedicine Integration',
      description: 'Seamlessly share your symptom data during virtual consultations with healthcare providers.',
      features: ['Real-time sharing', 'Video call integration', 'Collaborative diagnosis', 'Remote monitoring'],
      color: 'from-indigo-500 to-purple-500'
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
    },
    {
      icon: Heart,
      title: 'Patient Empowerment',
      description: 'Take control of your health communication',
      stat: '95% confidence'
    }
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden">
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
            Our
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {' '}Services
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive healthcare communication solutions designed to transform 
            how patients and providers interact and collaborate.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 h-full hover:bg-gray-700/40 transition-all duration-300 hover:border-cyan-500/30">
                <div className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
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
              See the measurable impact NeoMed has on healthcare communication and patient outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Transform Your Healthcare Communication?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of patients and healthcare providers who are already using NeoMed 
            to improve diagnosis accuracy and treatment outcomes.
          </p>
          <motion.button
            className="bg-gradient-to-r from-cyan-500 to-emerald-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/auth'}
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;