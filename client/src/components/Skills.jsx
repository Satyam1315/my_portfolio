import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaCode, FaFireAlt, FaClock, FaLightbulb, FaUsers } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss, SiJavascript, SiMysql, SiFirebase, SiCplusplus, SiHtml5, SiCss3, SiLaravel, SiGithub, SiVisualstudiocode, SiWordpress } from 'react-icons/si'
import axios from 'axios'

const Skills = () => {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  // Icon mapping for different skills
  const iconMap = {
    'C++': SiCplusplus,
    'JavaScript': SiJavascript,
    'HTML5': SiHtml5,
    'CSS3': SiCss3,
    'Tailwind CSS': SiTailwindcss,
    'React.js': FaReact,
    'Node.js': FaNodeJs,
    'Laravel': SiLaravel,
    'Express.js': SiExpress,
    'MySQL': SiMysql,
    'Firebase': SiFirebase,
    'MongoDB': SiMongodb,
    'Git': FaGitAlt,
    'GitHub': SiGithub,
    'VS Code': SiVisualstudiocode,
    'WordPress': SiWordpress,
    'Time Management': FaClock,
    'Problem Solving': FaLightbulb,
    'Team Collaboration': FaUsers,
  }

  const technologies = [
    { icon: FaReact, name: 'React', color: '#61DAFB' },
    { icon: FaNodeJs, name: 'Node.js', color: '#339933' },
    { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
    { icon: SiExpress, name: 'Express', color: '#000000' },
    { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
    { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
    { icon: FaDatabase, name: 'Database', color: '#4479A1' },
    { icon: FaCode, name: 'Clean Code', color: '#0EA5E9' },
  ]

  const colorMap = {
    'C++': '#00599C',
    'JavaScript': '#F7DF1E',
    'HTML5': '#E34F26',
    'CSS3': '#1572B6',
    'Tailwind CSS': '#06B6D4',
    'React.js': '#61DAFB',
    'Node.js': '#339933',
    'Laravel': '#FF2D20',
    'Express.js': '#000000',
    'MySQL': '#4479A1',
    'Firebase': '#FFCA28',
    'MongoDB': '#47A248',
    'Git': '#F05032',
    'GitHub': '#181717',
    'VS Code': '#007ACC',
    'WordPress': '#21759B',
    'Time Management': '#0ea5e9',
    'Problem Solving': '#a855f7',
    'Team Collaboration': '#ec4899',
  }

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || ''
        const response = await axios.get(`${apiUrl}/api/skills`)
        // Ensure we always set an array
        setSkills(Array.isArray(response.data) ? response.data : [])
        setLoading(false)
      } catch (error) {
        console.error('Error fetching skills:', error)
        setSkills([]) // Set empty array on error
        setLoading(false)
      }
    }
    fetchSkills()
  }, [])

  // Group skills by category - ensure skills is an array
  const groupedSkills = Array.isArray(skills) ? skills.reduce((acc, skill) => {
    const category = skill.category || 'Other'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push({
      ...skill,
      icon: iconMap[skill.name] || FaCode,
      color: colorMap[skill.name] || '#0ea5e9'
    })
    return acc
  }, {}) : {}

  return (
    <section id="skills" className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 bg-gradient-to-r from-primary-500 to-purple-600"></div>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {loading ? (
          <div className="py-12 text-center">
            <div className="inline-block w-12 h-12 border-t-2 border-b-2 rounded-full animate-spin border-primary-500"></div>
          </div>
        ) : (
          <div className="grid gap-12 md:grid-cols-2">
            {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.2 }}
                className="p-8 bg-white shadow-lg dark:bg-gray-800 rounded-xl"
                data-aos="fade-up"
                data-aos-delay={categoryIndex * 100}
              >
                <h3 className="mb-6 text-2xl font-bold gradient-text">
                  {category}
                </h3>
                <div className="space-y-6">
                  {categorySkills.map((skill, index) => {
                    const SkillIcon = skill.icon
                    return (
                      <div key={skill._id}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <SkillIcon size={24} style={{ color: skill.color }} />
                            <span className="font-medium">{skill.name}</span>
                          </div>
                          <span className="font-semibold text-primary-500">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden bg-gray-200 rounded-full dark:bg-gray-700">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                            }}
                          ></motion.div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Circular Skills (Core Expertise) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
          data-aos="fade-up"
        >
          <h3 className="mb-12 text-2xl font-bold text-center md:text-3xl">
            Core Expertise
          </h3>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { name: 'MERN Stack', percentage: 82, icon: FaReact },
              { name: 'Frontend Dev', percentage: 88, icon: SiJavascript },
              { name: 'Database', percentage: 79, icon: SiMongodb },
              { name: 'Full Stack', percentage: 80, icon: FaNodeJs },
            ].map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="relative w-32 h-32 mb-4">
                  {/* Background Circle */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-gray-200 dark:text-gray-700"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: "0 352" }}
                      whileInView={{ 
                        strokeDasharray: `${(item.percentage / 100) * 352} 352` 
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: index * 0.2 }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0ea5e9" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {/* Icon & Percentage */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <item.icon size={32} className="mb-1 text-primary-500" />
                    <span className="text-xl font-bold gradient-text">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
                <span className="font-semibold text-center">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
          data-aos="fade-up"
        >
          <h3 className="mb-12 text-2xl font-bold text-center md:text-3xl">
            Technologies I Work With
          </h3>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -10 }}
                className="flex flex-col items-center gap-4 p-6 transition-all bg-white shadow-lg dark:bg-gray-800 rounded-xl hover:shadow-2xl"
              >
                <tech.icon size={50} style={{ color: tech.color }} />
                <span className="font-semibold text-center">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
      </div>
    </section>
  )
}

export default Skills
