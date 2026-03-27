import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaDatabase, FaCode } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss, SiJavascript } from 'react-icons/si'

const About = () => {
  const skills = [
    { name: 'React.js' },
    { name: 'Node.js' },
    { name: 'JavaScript' },
    { name: 'Tailwind CSS' },
    { name: 'MongoDB' },
    { name: 'C++' },
  ]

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

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 mx-auto bg-gradient-to-r from-primary-500 to-purple-600"></div>
        </motion.div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left: About Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
            data-aos="fade-right"
          >
            <h3 className="text-2xl font-bold md:text-3xl">
              Full Stack Developer Building{' '}
              <span className="gradient-text">Modern Solutions</span>
            </h3>
            <p className="leading-relaxed text-gray-600 dark:text-gray-400">
              I'm a passionate full-stack developer currently pursuing B.Tech in Computer Science Engineering at 
              Lovely Professional University. With hands-on experience in building responsive web applications across 
              multiple projects, I've developed strong expertise in the MERN stack and modern web technologies.
            </p>
            <p className="leading-relaxed text-gray-600 dark:text-gray-400">
              I'm driven by problem-solving and creating seamless user experiences with clean, efficient code. 
              My adaptive approach and collaborative mindset help me work effectively in diverse teams while 
              continuously learning and improving my craft.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <h4 className="text-3xl font-bold gradient-text">5+</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Projects</p>
              </div>
              <div className="text-center">
                <h4 className="text-3xl font-bold gradient-text">1+</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Years Exp.</p>
              </div>
              {/* <div className="text-center">
                <h4 className="text-3xl font-bold gradient-text">200+</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Users Served</p>
              </div> */}
            </div>
          </motion.div>

          {/* Right: Skills Progress Bars */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
            data-aos="fade-left"
          >
            
          </motion.div>
        </div>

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

export default About
