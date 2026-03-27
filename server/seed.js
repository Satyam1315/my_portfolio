import User from './models/User.js';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Project.deleteMany();
    await Skill.deleteMany();

    console.log('✅ Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@portfolio.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin',
    });

    console.log('✅ Admin user created:', admin.email);

    // Seed projects
    const projects = [
      {
        title: 'Artist Portfolio Platform',
        description: 'Full-stack platform enabling artists to create and manage dynamic digital portfolios with secure media uploads',
        longDescription: 'A comprehensive MERN stack platform designed for artists to showcase and manage their work. Features include Cloudinary integration for secure media uploads, responsive user-centric interface, authentication system, and role-based access control. Built with focus on seamless user experience and secure data handling.',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
        technologies: ['React.js', 'Node.js', 'MongoDB', 'Express', 'Cloudinary', 'Tailwind CSS'],
        category: 'Full Stack',
        liveUrl: '',
        githubUrl: 'https://github.com/Satyam1315',
        featured: true,
        order: 1,
      },
      {
        title: 'School Management Website',
        description: 'MERN-based system for managing student, teacher, and class records with real-time updates',
        longDescription: 'A robust school management platform built with MERN stack that centralizes student, teacher, and class information. Features RESTful APIs for consistent data handling, real-time updates across modules, optimized component structure for faster load times, and seamless navigation. Significantly improves administrative efficiency.',
        image: 'https://images.unsplash.com/photo-1427504494785-f73b27a08c0c?w=800',
        technologies: ['React.js', 'Node.js', 'MongoDB', 'Express', 'RESTful API'],
        category: 'Full Stack',
        liveUrl: '',
        githubUrl: 'https://github.com/Satyam1315',
        featured: true,
        order: 2,
      },
      {
        title: 'Freelancing Platform',
        description: 'Job marketplace platform where freelancers can search for opportunities and manage applications',
        longDescription: 'A comprehensive freelancing platform built with HTML, CSS, and PHP. Freelancers can create profiles, browse through job listings with advanced filtering, and apply to opportunities posted by clients. Includes job management dashboard with application tracking and conditional chat functionality after selection. Streamlines the freelancer-client connection process.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
        technologies: ['HTML5', 'CSS', 'PHP', 'MySQL'],
        category: 'Full Stack',
        liveUrl: '',
        githubUrl: 'https://github.com/Satyam1315',
        featured: false,
        order: 3,
      },
    ];

    await Project.insertMany(projects);
    console.log('✅ Projects seeded');

    // Seed skills
    const skills = [
      // Frontend Skills
      { name: 'HTML5', category: 'Frontend', level: 90, order: 1 },
      { name: 'CSS3', category: 'Frontend', level: 88, order: 2 },
      { name: 'Tailwind CSS', category: 'Frontend', level: 85, order: 3 },
      { name: 'JavaScript', category: 'Frontend', level: 90, order: 4 },
      { name: 'React.js', category: 'Frontend', level: 85, order: 5 },
      
      // Backend Skills
      { name: 'Node.js', category: 'Backend', level: 82, order: 6 },
      { name: 'Express.js', category: 'Backend', level: 80, order: 7 },
      { name: 'C++', category: 'Backend', level: 78, order: 8 },
      
      // Database Skills
      { name: 'MongoDB', category: 'Database', level: 82, order: 9 },
      
      // Tools
      { name: 'Git', category: 'Tools', level: 85, order: 10 },
      { name: 'GitHub', category: 'Tools', level: 85, order: 11 },
      { name: 'VS Code', category: 'Tools', level: 90, order: 12 },
      
      // Soft Skills (using Other category)
      { name: 'Problem Solving', category: 'Other', level: 90, order: 13 },
      { name: 'Team Collaboration', category: 'Other', level: 88, order: 14 },
      { name: 'Adaptive Learning', category: 'Other', level: 85, order: 15 },
      { name: 'Quick Learner', category: 'Other', level: 88, order: 16 },
    ];

    await Skill.insertMany(skills);
    console.log('✅ Skills seeded');

    console.log('🎉 Database seeded successfully!');
    console.log(`\n📧 Admin Email: ${admin.email}`);
    console.log(`🔑 Admin Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
