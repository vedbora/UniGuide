import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Target, 
  FileText, 
  BarChart3, 
  Users, 
  Award,
  CheckCircle,
  Star,
  Zap,
  Shield
} from 'lucide-react';

export const FeaturesPage: React.FC = () => {
  const mainFeatures = [
    {
      icon: TrendingUp,
      title: 'Smart Career Planning',
      description: 'AI-powered career suggestions based on your interests, skills, and market trends.',
      features: [
        'Personalized career recommendations',
        'Industry trend analysis',
        'Skill gap identification',
        'Career pathway visualization'
      ],
      color: 'bg-blue-500',
    },
    {
      icon: Target,
      title: 'Advanced Skill Tracking',
      description: 'Comprehensive skill assessment and progress monitoring system.',
      features: [
        'Real-time progress tracking',
        'Skill level assessments',
        'Competency mapping',
        'Learning recommendations'
      ],
      color: 'bg-green-500',
    },
    {
      icon: FileText,
      title: 'Professional Resume Builder',
      description: 'Create stunning resumes with our template-based builder and expert tips.',
      features: [
        'ATS-optimized templates',
        'Real-time preview',
        'Custom formatting options',
        'Export in multiple formats'
      ],
      color: 'bg-purple-500',
    },
    {
      icon: BarChart3,
      title: 'Interactive Analytics',
      description: 'Detailed insights and visualizations of your career progress.',
      features: [
        'Progress dashboards',
        'Skill distribution charts',
        'Career milestone tracking',
        'Performance analytics'
      ],
      color: 'bg-orange-500',
    },
  ];

  const additionalFeatures = [
    { icon: Users, title: 'Community Support', description: 'Connect with peers and mentors' },
    { icon: Award, title: 'Certification Tracking', description: 'Track your achievements and certifications' },
    { icon: Star, title: 'Personalized Recommendations', description: 'Get tailored suggestions for your growth' },
    { icon: Zap, title: 'Quick Actions', description: 'Fast access to frequently used features' },
    { icon: Shield, title: 'Data Security', description: 'Your information is safe and secure' },
    { icon: CheckCircle, title: 'Goal Setting', description: 'Set and track your career objectives' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Powerful Features</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Everything you need to plan, track, and achieve your career goals - all in one comprehensive platform.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Features */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive suite of tools designed to support your entire career journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mainFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 mb-4">{feature.description}</p>
                      <ul className="space-y-2">
                        {feature.features.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Additional Features */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Even more tools and capabilities to enhance your career development experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-gray-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started with UniGuide in just a few simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Sign Up', description: 'Create your free account' },
              { step: '2', title: 'Complete Profile', description: 'Add your skills and interests' },
              { step: '3', title: 'Explore Paths', description: 'Discover career opportunities' },
              { step: '4', title: 'Track Progress', description: 'Monitor your growth' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of students who are already using UniGuide to plan and achieve their career goals.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started Today
            </button>
          </motion.div>
        </section>
      </div>
    </div>
  );
};