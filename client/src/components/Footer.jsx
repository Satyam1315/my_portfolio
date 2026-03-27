import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'
import { Link } from 'react-scroll'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/Satyam1315', label: 'GitHub' },
    { icon: FaLinkedin, url: 'https://www.linkedin.com/in/satyam1315/', label: 'LinkedIn' },
    { icon: FaEnvelope, url: 'mailto:satyamkumarsingh1315@gmail.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Projects', to: 'projects' },
    { name: 'Skills', to: 'skills' },
    { name: 'Experience', to: 'experience' },
    { name: 'Certificates', to: 'certificates' },
    { name: 'Achievements', to: 'achievements' },
    { name: 'Contact', to: 'contact' },
  ]

  return (
    <footer className="pt-12 pb-6 text-white bg-gray-900">
      <div className="container-custom">
        <div className="grid gap-8 mb-8 md:grid-cols-3">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-4 text-2xl font-bold gradient-text">
              {'<Satyam />'}
            </h3>
            <p className="mb-4 text-gray-400">
              MERN Stack Developer passionate about creating amazing web experiences
              with modern technologies and innovative solutions.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center w-10 h-10 transition-all bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-primary-500 hover:to-purple-600"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    className="inline-block text-gray-400 transition-colors duration-300 cursor-pointer hover:text-primary-400 hover:translate-x-2"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="mb-4 text-lg font-semibold">Get In Touch</h4>
            <div className="space-y-2 text-gray-400">
              {/* <p>📍 Ranchi, </p> */}
              <p>📧 satyamkumarsingh1315@gmail.com</p>
              <p>📱 +91 8987877442</p>
              <p className="mt-4">
                <span className="text-primary-400">Available for freelance work</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-800"></div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row"
        >
          <p>
            © {currentYear} Satyam Kumar Singh. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            Made with <FaHeart className="text-red-500 animate-pulse" /> using MERN Stack
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
