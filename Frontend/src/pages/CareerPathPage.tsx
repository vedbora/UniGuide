import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, LineElement, PointElement } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { TrendingUp, Code, AtSign as Design, BriefcaseBusiness as Business, Fence as Science, ArrowRight } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, LineElement, PointElement);

export const CareerPathPage: React.FC = () => {
  const [selectedPath, setSelectedPath] = useState<string>('');

  const careerPaths = [
    {
      id: 'web-dev',
      title: 'Web Development',
      icon: Code,
      description: 'Build modern web applications',
      color: 'bg-blue-500',
      roadmap: [
        { stage: 'HTML/CSS', level: 'Beginner', duration: '2 months' },
        { stage: 'JavaScript', level: 'Intermediate', duration: '3 months' },
        { stage: 'React/Vue', level: 'Intermediate', duration: '4 months' },
        { stage: 'Backend (Node.js)', level: 'Advanced', duration: '3 months' },
        { stage: 'Full Stack Dev', level: 'Expert', duration: '6 months' },
      ],
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
      salaryRange: '₹3-15 LPA',
      growth: [30, 45, 60, 75, 90, 100],
    },
    {
      id: 'data-science',
      title: 'Data Science',
      icon: Science,
      description: 'Analyze data and build ML models',
      color: 'bg-green-500',
      roadmap: [
        { stage: 'Python Basics', level: 'Beginner', duration: '2 months' },
        { stage: 'Statistics', level: 'Intermediate', duration: '3 months' },
        { stage: 'Machine Learning', level: 'Intermediate', duration: '4 months' },
        { stage: 'Deep Learning', level: 'Advanced', duration: '5 months' },
        { stage: 'Data Scientist', level: 'Expert', duration: '6 months' },
      ],
      skills: ['Python', 'Statistics', 'SQL', 'Machine Learning', 'TensorFlow', 'Pandas'],
      salaryRange: '₹5-25 LPA',
      growth: [25, 40, 55, 70, 85, 100],
    },
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      icon: Design,
      description: 'Create beautiful user experiences',
      color: 'bg-purple-500',
      roadmap: [
        { stage: 'Design Principles', level: 'Beginner', duration: '2 months' },
        { stage: 'Figma/Adobe XD', level: 'Intermediate', duration: '2 months' },
        { stage: 'User Research', level: 'Intermediate', duration: '3 months' },
        { stage: 'Prototyping', level: 'Advanced', duration: '3 months' },
        { stage: 'Senior Designer', level: 'Expert', duration: '6 months' },
      ],
      skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Visual Design', 'Usability'],
      salaryRange: '₹3-20 LPA',
      growth: [35, 50, 65, 80, 90, 100],
    },
    {
      id: 'business',
      title: 'Business Analytics',
      icon: Business,
      description: 'Drive business decisions with data',
      color: 'bg-orange-500',
      roadmap: [
        { stage: 'Excel Mastery', level: 'Beginner', duration: '1 month' },
        { stage: 'SQL & Databases', level: 'Intermediate', duration: '2 months' },
        { stage: 'Power BI/Tableau', level: 'Intermediate', duration: '3 months' },
        { stage: 'Business Intelligence', level: 'Advanced', duration: '4 months' },
        { stage: 'Analytics Lead', level: 'Expert', duration: '6 months' },
      ],
      skills: ['Excel', 'SQL', 'Power BI', 'Tableau', 'Statistics', 'Business Intelligence'],
      salaryRange: '₹4-18 LPA',
      growth: [40, 55, 70, 85, 95, 100],
    },
  ];

  const getSelectedPathData = () => {
    return careerPaths.find(path => path.id === selectedPath);
  };

  const chartData = {
    labels: ['Month 1', 'Month 6', 'Month 12', 'Month 18', 'Month 24', 'Month 30'],
    datasets: [
      {
        label: 'Skill Progress (%)',
        data: selectedPath ? getSelectedPathData()?.growth : [0, 0, 0, 0, 0, 0],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 2,
        borderRadius: 4,
      },
    ],
  };

  const lineChartData = {
    labels: ['Month 1', 'Month 6', 'Month 12', 'Month 18', 'Month 24', 'Month 30'],
    datasets: [
      {
        label: 'Career Growth',
        data: selectedPath ? getSelectedPathData()?.growth : [0, 0, 0, 0, 0, 0],
        borderColor: 'rgba(147, 51, 234, 1)',
        backgroundColor: 'rgba(147, 51, 234, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Career Progress Timeline',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Career Path Explorer</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover your ideal career path with interactive roadmaps and real-time progress tracking.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Career Path Selection */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Career Path</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select a career path to see detailed roadmap, required skills, and growth projections.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerPaths.map((path, index) => {
              const Icon = path.icon;
              return (
                <motion.div
                  key={path.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                    selectedPath === path.id ? 'ring-2 ring-blue-500 transform scale-105' : ''
                  }`}
                  onClick={() => setSelectedPath(path.id)}
                >
                  <div className={`w-12 h-12 ${path.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{path.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{path.description}</p>
                  <div className="flex items-center text-blue-600 text-sm font-medium">
                    <span>Explore Path</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Selected Path Details */}
        {selectedPath && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Roadmap */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Learning Roadmap</h3>
                  <div className="space-y-4">
                    {getSelectedPathData()?.roadmap.map((stage, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{stage.stage}</h4>
                          <p className="text-sm text-gray-600">
                            {stage.level} • {stage.duration}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills & Salary */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Information</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Required Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {getSelectedPathData()?.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Salary Range</h4>
                      <p className="text-2xl font-bold text-green-600">
                        {getSelectedPathData()?.salaryRange}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Charts */}
        {selectedPath && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Progress Analytics</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Skill Development</h3>
                <Bar data={chartData} options={chartOptions} />
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Career Growth Trajectory</h3>
                <Line data={lineChartData} options={chartOptions} />
              </div>
            </div>
          </motion.section>
        )}

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
              Choose your path and start building the skills you need for your dream career.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Learning Today
            </button>
          </div>
        </motion.section>
      </div>
    </div>
  );
};