import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award, BookOpen, TrendingUp, Heart } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'We help students set clear, achievable career goals and provide the roadmap to reach them.',
    },
    {
      icon: Users,
      title: 'Student-Centric',
      description: 'Every feature is designed with students in mind, making career planning accessible and engaging.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from user experience to career guidance.',
    },
    {
      icon: BookOpen,
      title: 'Learning',
      description: 'Continuous learning is at the heart of our platform, helping students grow and adapt.',
    },
  ];

  const team = [
    {
      name: 'Arjun Sharma',
      role: 'Founder & CEO',
      description: 'Former Google engineer passionate about empowering students.',
    },
    {
      name: 'Priya Patel',
      role: 'Head of Product',
      description: 'UX expert with 10+ years in educational technology.',
    },
    {
      name: 'Rohit Kumar',
      role: 'Lead Developer',
      description: 'Full-stack developer building scalable solutions.',
    },
    {
      name: 'Sneha Reddy',
      role: 'Career Counselor',
      description: 'Certified career counselor helping students find their path.',
    },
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">About UniGuide</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Empowering students to make informed career decisions and achieve their dreams through smart planning and skill development.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mission Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              To bridge the gap between academic learning and career success by providing students with the tools, 
              insights, and guidance they need to make informed decisions about their future.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-lg shadow-lg p-8"
            >
              <div className="flex items-center mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Vision</h3>
              </div>
              <p className="text-gray-600">
                To be the world's leading platform for student career development, helping millions of students 
                discover their potential and achieve their career aspirations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white rounded-lg shadow-lg p-8"
            >
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 text-red-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Values</h3>
              </div>
              <p className="text-gray-600">
                We believe in transparency, continuous learning, and putting students first. Our platform is built 
                on trust, innovation, and the commitment to student success.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Stand For</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our core values guide everything we do and shape how we serve our student community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <Icon className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Story Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-lg shadow-lg p-8 lg:p-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
            <div className="prose max-w-none text-gray-600">
              <p className="mb-4">
                UniGuide was born from a simple observation: too many talented students were struggling to navigate 
                their career paths. Despite having access to quality education, many lacked the guidance and tools 
                needed to make informed decisions about their future.
              </p>
              <p className="mb-4">
                Founded in 2023 by a team of educators, technologists, and career counselors, UniGuide set out to 
                democratize career guidance. We wanted to create a platform where every student, regardless of their 
                background or location, could access personalized career planning tools.
              </p>
              <p className="mb-4">
                Today, we've helped over 10,000 students discover their potential, track their skills, and build 
                compelling resumes. Our platform combines cutting-edge technology with proven career development 
                methodologies to deliver personalized guidance at scale.
              </p>
              <p>
                As we continue to grow, our commitment remains unchanged: to empower every student to achieve their 
                career dreams through smart planning, skill development, and continuous learning.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Team Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A diverse group of passionate individuals working together to make career planning accessible to all students.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 text-sm font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};