import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { Plus, TrendingUp, Award, Target, BookOpen, Save } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SkillSearch } from '../components/SkillSearch';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export const SkillsPage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [skills, setSkills] = useState(() => {
    // Load user's skills or default empty array
    return user?.skills?.map((skillName, index) => ({
      name: skillName,
      level: Math.floor(Math.random() * 40) + 60, // Random level for demo
      category: 'General',
      color: colors[index % colors.length]
    })) || [];
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>(user?.skills || []);

  const [isAddingSkill, setIsAddingSkill] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: '', level: 50, category: 'Programming' });

  const categories = ['Programming', 'Frontend', 'Backend', 'Database', 'Tools', 'Design'];
  const colors = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4', '#84CC16', '#F97316'];

  const handleSkillAdd = (skillName: string) => {
    if (!selectedSkills.includes(skillName)) {
      const newSelectedSkills = [...selectedSkills, skillName];
      setSelectedSkills(newSelectedSkills);
      
      const newSkillObj = {
        name: skillName,
        level: 50,
        category: 'General',
        color: colors[skills.length % colors.length]
      };
      setSkills([...skills, newSkillObj]);
    }
  };

  const handleSkillRemove = (skillName: string) => {
    setSelectedSkills(selectedSkills.filter(skill => skill !== skillName));
    setSkills(skills.filter(skill => skill.name !== skillName));
  };

  const saveSkills = () => {
    updateUser({ skills: selectedSkills });
    alert('Skills saved successfully!');
  };

  const barChartData = {
    labels: skills.map(skill => skill.name),
    datasets: [
      {
        label: 'Skill Level (%)',
        data: skills.map(skill => skill.level),
        backgroundColor: skills.map(skill => skill.color),
        borderColor: skills.map(skill => skill.color),
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const pieChartData = {
    labels: categories,
    datasets: [
      {
        data: categories.map(category => 
          skills.filter(skill => skill.category === category).length
        ),
        backgroundColor: colors,
        borderColor: colors,
        borderWidth: 2,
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
        text: 'Your Skills Overview',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Skills by Category',
      },
    },
  };

  const handleAddSkill = () => {
    if (newSkill.name && newSkill.level > 0) {
      const color = colors[skills.length % colors.length];
      setSkills([...skills, { ...newSkill, color }]);
      setNewSkill({ name: '', level: 0, category: 'Programming' });
      setIsAddingSkill(false);
    }
  };

  const getSkillLevel = (level: number) => {
    if (level >= 90) return { label: 'Expert', color: 'text-green-600' };
    if (level >= 70) return { label: 'Advanced', color: 'text-blue-600' };
    if (level >= 50) return { label: 'Intermediate', color: 'text-yellow-600' };
    return { label: 'Beginner', color: 'text-red-600' };
  };

  const averageSkillLevel = Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length);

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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Skills Tracker</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Monitor your skills, track your progress, and identify areas for improvement.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Cards */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">{skills.length}</h3>
                  <p className="text-gray-600">Total Skills</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">{averageSkillLevel}%</h3>
                  <p className="text-gray-600">Average Level</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">{skills.filter(s => s.level >= 80).length}</h3>
                  <p className="text-gray-600">Expert Level</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">{skills.filter(s => s.level < 70).length}</h3>
                  <p className="text-gray-600">Need Improvement</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills List */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Your Skills</h2>
            <div className="flex space-x-2">
              <button
                onClick={() => setIsAddingSkill(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Skill</span>
              </button>
              <button
                onClick={saveSkills}
                className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-green-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </div>

          {/* Skill Search */}
          <div className="mb-8">
            <SkillSearch
              selectedSkills={selectedSkills}
              onSkillAdd={handleSkillAdd}
              onSkillRemove={handleSkillRemove}
              placeholder="Search for skills to add..."
            />
          </div>

          {isAddingSkill && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-lg p-6 mb-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Skill</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Skill name"
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={newSkill.category}
                  onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Level (0-100)"
                  min="0"
                  max="100"
                  value={newSkill.level}
                  onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value) })}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex space-x-2 mt-4">
                <button
                  onClick={handleAddSkill}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Add
                </button>
                <button
                  onClick={() => setIsAddingSkill(false)}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const skillLevel = getSkillLevel(skill.level);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{skill.name}</h3>
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                      {skill.category}
                    </span>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-sm font-medium ${skillLevel.color}`}>
                        {skillLevel.label}
                      </span>
                      <span className="text-sm text-gray-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${skill.level}%`,
                          backgroundColor: skill.color 
                        }}
                      ></div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSkillRemove(skill.name)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Charts */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Skills Analytics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <Bar data={barChartData} options={chartOptions} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <Pie data={pieChartData} options={pieOptions} />
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};