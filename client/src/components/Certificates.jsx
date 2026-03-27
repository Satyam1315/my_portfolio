import { motion } from 'framer-motion'
import { FaCertificate } from 'react-icons/fa'

const Certificates = () => {
  const certificates = [
    {
      title: 'Full Stack Development with React and Node',
      issuer: 'Lovely Professional University',
      period: 'July 2025',
      description: 'Completed comprehensive certification course on Full Stack Development with React and Node.js. Built multiple real-world projects using the MERN stack.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    },
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      period: 'April 2025',
      description: 'Successfully completed NPTEL course on Cloud Computing, gaining knowledge of cloud platforms, services, and deployment strategies.',
      technologies: ['Cloud Services', 'Deployment', 'Infrastructure'],
    },
    {
      title: 'Object Oriented Programming',
      issuer: 'Neocolab',
      period: 'Dec 2024',
      description: 'Completed OOP certification focusing on design patterns, principles, and C++ implementation.',
      technologies: ['C++', 'OOP Concepts', 'Design Patterns'],
    },
    {
      title: 'JavaScript Fundamentals',
      issuer: 'Infosys',
      period: 'Feb 2024',
      description: 'Completed JavaScript certification course covering core concepts, ES6+, DOM manipulation, and asynchronous programming.',
      technologies: ['JavaScript', 'ES6+', 'DOM', 'Async Programming'],
    },
  ]

  return (
    <section id="certificates" className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional certifications and specialized training courses
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary-500/20 mb-4">
                <FaCertificate size={24} color="#a855f7" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
              <h4 className="text-primary-500 font-semibold mb-2">{cert.issuer}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{cert.period}</p>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">{cert.description}</p>

              {/* Technologies/Skills */}
              <div className="flex flex-wrap gap-2">
                {cert.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates
