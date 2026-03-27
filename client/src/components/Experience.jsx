import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'

const Experience = () => {
  const experiences = [
    {
      type: 'education',
      title: 'B.Tech in Computer Science Engineering',
      company: 'Lovely Professional University',
      period: 'Aug 2023 - Present',
      description: 'Pursuing Bachelor of Technology in Computer Science and Engineering. CGPA: 7.53. Focusing on Full Stack Development, Data Structures, Algorithms, and modern web technologies. Based in Phagwara, Punjab.',
      technologies: ['DSA', 'MERN Stack', 'Web Development', 'Algorithms'],
    },
    {
      type: 'education',
      title: 'Intermediate (12th Grade)',
      company: 'Bridgeford School',
      period: 'Mar 2021 - May 2023',
      description: 'Completed Intermediate studies with PCM (Physics, Chemistry, Mathematics) stream. Percentage: 75%. Located in Ranchi, Jharkhand.',
      technologies: ['Science', 'Mathematics', 'Physics', 'Chemistry'],
    },
    {
      type: 'education',
      title: 'Matriculation (10th Grade)',
      company: 'Bridgeford School',
      period: 'Mar 2020 - May 2021',
      description: 'Completed Matriculation with 94%. Developed strong foundation in core subjects and analytical thinking. Located in Ranchi, Jharkhand.',
      technologies: ['Foundation Studies', 'Core Subjects'],
    },
  ]

  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Academic journey and educational background
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-500 to-purple-600"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col`}
                data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
              >
                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all"
                  >
                    {/* Icon Badge */}
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 bg-purple-500 text-white">
                      <FaGraduationCap size={20} />
                    </div>

                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <h4 className="text-primary-500 font-semibold mb-2">{item.company}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{item.period}</p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{item.description}</p>

                    {/* Technologies */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Center Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="w-full h-full rounded-full bg-purple-500 border-4 border-white dark:border-gray-900 shadow-lg"
                  ></motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
