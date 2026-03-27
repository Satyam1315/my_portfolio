import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa'
import { Link } from 'react-scroll'

const Hero = () => {
  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/Satyam1315', label: 'GitHub' },
    { icon: FaLinkedin, url: 'https://www.linkedin.com/in/satyam1315/', label: 'LinkedIn' },
    { icon: FaEnvelope, url: 'mailto:satyamkumarsingh1315@gmail.com', label: 'Email' },
  ]

  return (
    <section id="home" className="relative flex items-center justify-center min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute rounded-full top-20 left-20 w-72 h-72 bg-primary-500/30 filter blur-3xl animate-float"></div>
        <div className="absolute rounded-full bottom-20 right-20 w-96 h-96 bg-purple-500/30 filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-custom section-padding">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-lg font-semibold md:text-xl text-primary-500">
                Hi, I'm
              </h2>
              <h1 className="mt-2 text-4xl font-bold md:text-6xl lg:text-7xl">
                Satyam Kumar Singh
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-semibold md:text-3xl lg:text-4xl"
            >
              <TypeAnimation
                sequence={[
                  'MERN Stack Developer',
                  2000,
                  'Full Stack Developer',
                  2000,
                  'React.js Developer',
                  2000,
                  'Web Developer',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                className="gradient-text"
                repeat={Infinity}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="max-w-lg text-lg text-gray-600 dark:text-gray-400"
            >
              A passionate MERN Stack Developer with expertise in building responsive, full-stack web applications. 
              Dedicated to crafting seamless user experiences through modern technologies and performance optimization. 
              Quick learner with strong problem-solving skills and proven ability to collaborate effectively in diverse teams.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="contact"
                smooth={true}
                duration={500}
                className="cursor-pointer btn-primary"
              >
                Get In Touch
              </Link>
              <a
                href="/Resume.pdf"
                download
                className="flex items-center gap-2 btn-outline"
              >
                <FaDownload />
                Download CV
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex gap-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center w-12 h-12 text-gray-700 transition-colors bg-gray-200 rounded-full dark:bg-gray-800 dark:text-gray-300 hover:bg-primary-500 hover:text-white"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative mx-auto"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Glowing Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 via-purple-600 to-pink-600 animate-gradient"></div>

              {/* Image Container */}
              <div className="absolute overflow-hidden bg-gray-200 rounded-full inset-2 dark:bg-gray-800">
                <img
                  src="/profile.jpg"
                  alt="Profile"
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Floating Icons */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg -top-4 -right-4 dark:bg-gray-800"
              >
                <span className="text-2xl">⚛️</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                className="absolute flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg -bottom-4 -left-4 dark:bg-gray-800"
              >
                <span className="text-2xl">📦</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute transform -translate-x-1/2 bottom-8 left-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex justify-center w-6 h-10 border-2 rounded-full border-primary-500"
        >
          <div className="w-1 h-3 mt-2 rounded-full bg-primary-500"></div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
