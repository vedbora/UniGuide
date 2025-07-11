export const skillsDatabase = [
  // Programming Languages
  'JavaScript', 'Python', 'Java', 'C++', 'C#', 'TypeScript', 'Go', 'Rust', 'Swift', 'Kotlin',
  'PHP', 'Ruby', 'Scala', 'R', 'MATLAB', 'Perl', 'Dart', 'Objective-C', 'Assembly', 'COBOL',
  
  // Web Development
  'HTML', 'CSS', 'React', 'Angular', 'Vue.js', 'Node.js', 'Express.js', 'Next.js', 'Nuxt.js',
  'Svelte', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'Sass', 'Less', 'Webpack', 'Vite', 'Parcel',
  
  // Mobile Development
  'React Native', 'Flutter', 'Ionic', 'Xamarin', 'Android Development', 'iOS Development',
  'Cordova', 'PhoneGap', 'Unity', 'Unreal Engine',
  
  // Backend & Databases
  'MongoDB', 'MySQL', 'PostgreSQL', 'SQLite', 'Redis', 'Cassandra', 'DynamoDB', 'Firebase',
  'Supabase', 'GraphQL', 'REST API', 'gRPC', 'Microservices', 'Docker', 'Kubernetes',
  
  // Cloud & DevOps
  'AWS', 'Azure', 'Google Cloud', 'Heroku', 'Netlify', 'Vercel', 'DigitalOcean', 'Jenkins',
  'GitHub Actions', 'GitLab CI', 'Terraform', 'Ansible', 'Chef', 'Puppet', 'Nagios',
  
  // Data Science & AI
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas',
  'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter', 'Apache Spark', 'Hadoop', 'Tableau', 'Power BI',
  
  // Design & UI/UX
  'Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'InDesign', 'After Effects',
  'Principle', 'Framer', 'Zeplin', 'InVision', 'Marvel', 'Canva', 'Blender',
  
  // Testing & Quality Assurance
  'Jest', 'Cypress', 'Selenium', 'Playwright', 'Postman', 'JUnit', 'Mocha', 'Chai',
  'TestNG', 'Cucumber', 'LoadRunner', 'JMeter', 'Appium', 'SoapUI',
  
  // Project Management & Tools
  'Jira', 'Trello', 'Asana', 'Monday.com', 'Slack', 'Microsoft Teams', 'Zoom', 'Git',
  'GitHub', 'GitLab', 'Bitbucket', 'SVN', 'Mercurial', 'Notion', 'Confluence',
  
  // Business & Marketing
  'Digital Marketing', 'SEO', 'SEM', 'Social Media Marketing', 'Content Marketing',
  'Email Marketing', 'Google Analytics', 'Facebook Ads', 'Google Ads', 'HubSpot',
  'Salesforce', 'Mailchimp', 'Hootsuite', 'Buffer', 'Canva', 'WordPress',
  
  // Finance & Accounting
  'Excel', 'QuickBooks', 'SAP', 'Oracle', 'Tally', 'Financial Modeling', 'Budgeting',
  'Forecasting', 'Risk Management', 'Investment Analysis', 'Tax Preparation', 'Auditing',
  
  // Soft Skills
  'Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Critical Thinking',
  'Time Management', 'Project Management', 'Public Speaking', 'Negotiation', 'Mentoring',
  'Customer Service', 'Sales', 'Presentation Skills', 'Conflict Resolution', 'Adaptability',
  
  // Industry Specific
  'Healthcare', 'Education', 'Finance', 'E-commerce', 'Gaming', 'Automotive', 'Aerospace',
  'Biotechnology', 'Renewable Energy', 'Cybersecurity', 'Blockchain', 'IoT', 'AR/VR',
  'Robotics', 'Artificial Intelligence', 'Machine Learning', 'Data Analytics'
];

export const getSkillSuggestions = (query: string): string[] => {
  if (!query) return [];
  
  const lowercaseQuery = query.toLowerCase();
  return skillsDatabase
    .filter(skill => skill.toLowerCase().includes(lowercaseQuery))
    .slice(0, 10);
};

export const getRandomSkills = (count: number = 5): string[] => {
  const shuffled = [...skillsDatabase].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};