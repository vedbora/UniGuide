import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { ResumeUpload } from '../components/ResumeUpload';
import { 
  TrendingUp, 
  Target, 
  FileText, 
  Award, 
  Users, 
  BookOpen,
  ArrowRight,
  CheckCircle,
  Upload,
  AlertTriangle
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { user } = useAuth();
  const [showResumeUpload, setShowResumeUpload] = React.useState(false);

  const quickActions = [
    {
      title: 'Explore Skills',
      description: 'Track your progress and discover new skills',
      icon: Target,
      link: '/skills',
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      title: 'Build Resume',
      description: 'Create a professional resume in minutes',
      icon: FileText,
      link: '/resume-builder',
      color: 'bg-purple-500 hover:bg-purple-600',
    },
    {
      title: 'Career Path',
      description: 'Discover your ideal career roadmap',
      icon: TrendingUp,
      link: '/career-path',
      color: 'bg-green-500 hover:bg-green-600',
    },
  ];

  const stats = [
    { label: 'Skills Added', value: user?.skills?.length || '0', icon: CheckCircle },
    { label: 'Resume Score', value: user?.resumeAnalysis?.score ? `${user.resumeAnalysis.score}%` : 'N/A', icon: FileText },
    { label: 'ATS Score', value: user?.resumeAnalysis?.atsScore ? `${user.resumeAnalysis.atsScore}%` : 'N/A', icon: TrendingUp },
    { label: 'Missing Fields', value: user?.resumeAnalysis?.missingFields?.length || '0', icon: AlertTriangle },
  ];

  const recentActivity = [
    { action: 'Completed JavaScript Fundamentals', time: '2 hours ago' },
    { action: 'Updated resume profile', time: '1 day ago' },
    { action: 'Explored Web Development path', time: '3 days ago' },
    { action: 'Added React.js to skills', time: '1 week ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold mb-4">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Continue your journey towards your dream career
            </p>
            <div className="flex justify-center">
              <div className="flex items-center space-x-2 bg-white bg-opacity-20 rounded-lg px-4 py-2">
                <Award className="w-5 h-5 text-yellow-300" />
                <span className="text-sm">Career Progress: 65%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <section className="mb-12">
          {/* Resume Upload Section */}
          {!user?.resumeUploaded && (
            <div className="mb-8">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Upload Your Resume</h3>
                    <p className="text-orange-100">Get personalized insights and improve your resume with AI analysis</p>
                  </div>
                  <button
                    onClick={() => setShowResumeUpload(true)}
                    className="bg-white text-orange-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center space-x-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Now</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {showResumeUpload && (
            <div className="mb-8">
              <ResumeUpload onAnalysisComplete={() => setShowResumeUpload(false)} />
            </div>
          )}

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link
                    to={action.link}
                    className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 group"
                  >
                    <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4 transition-colors duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{action.description}</p>
                    <div className="flex items-center text-blue-600 group-hover:text-blue-700">
                      <span className="text-sm font-medium">Get Started</span>
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Progress</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md p-6 text-center"
                >
                  <div className="flex justify-center mb-2">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{activity.action}</p>
                    <p className="text-gray-500 text-sm">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Resume Analysis Summary */}
        {user?.resumeAnalysis && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Resume Analysis Summary</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Suggestions</h3>
                  <div className="space-y-2">
                    {user.resumeAnalysis.suggestions.slice(0, 3).map((suggestion, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <p className="text-gray-700 text-sm">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Strengths</h3>
                  <div className="space-y-2">
                    {user.resumeAnalysis.strengths.slice(0, 3).map((strength, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <p className="text-gray-700 text-sm">{strength}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};