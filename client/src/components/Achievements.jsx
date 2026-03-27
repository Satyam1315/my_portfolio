import { motion } from 'framer-motion'
import { FaTrophy, FaStar, FaBookmark } from 'react-icons/fa'

const Achievements = () => {
  const achievements = [
    {
      type: 'badge',
      title: 'Problem Solving Excellence',
      issuer: 'HackerRank',
      period: '2024',
      description: 'Achieved 5-Star Badge in Problem Solving on HackerRank, demonstrating strong algorithmic and coding skills.',
      technologies: ['Algorithms', 'Data Structures', 'Problem Solving'],
      icon: FaTrophy,
      color: '#f59e0b',
    },
    {
      type: 'milestone',
      title: 'LeetCode Milestone',
      issuer: 'LeetCode',
      period: '2024',
      description: 'Successfully solved 100+ questions on LeetCode covering various difficulty levels and problem domains.',
      technologies: ['Algorithms', 'Data Structures', 'Coding'],
      icon: FaStar,
      color: '#ef4444',
    },
  ]

  return (
    <section id="achievements" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Recognitions and milestones achieved through dedication and hard work
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => {
            const AchievementIcon = achievement.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 rounded-full mx-auto mb-4" style={{ backgroundColor: `${achievement.color}20` }}>
                  <AchievementIcon size={32} style={{ color: achievement.color }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                <h4 className="text-primary-500 font-semibold mb-2">{achievement.issuer}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{achievement.period}</p>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{achievement.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {achievement.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Achievements
