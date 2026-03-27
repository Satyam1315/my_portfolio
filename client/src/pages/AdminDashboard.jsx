import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaSignOutAlt, FaProjectDiagram, FaEnvelope, FaCog, FaChartBar } from 'react-icons/fa'
import { toast } from 'react-toastify'
import axios from 'axios'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [showProjectModal, setShowProjectModal] = useState(false)
  const [showSkillModal, setShowSkillModal] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [editingSkill, setEditingSkill] = useState(null)
  const navigate = useNavigate()

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    image: '',
    technologies: '',
    category: 'Full Stack',
    liveUrl: '',
    githubUrl: '',
  })

  const [skillForm, setSkillForm] = useState({
    name: '',
    category: 'Frontend',
    level: 50,
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token')
      const config = { headers: { Authorization: `Bearer ${token}` } }
      const apiUrl = import.meta.env.VITE_API_URL || ''

      const [projectsRes, skillsRes, messagesRes] = await Promise.all([
        axios.get(`${apiUrl}/api/projects`, config),
        axios.get(`${apiUrl}/api/skills`, config),
        axios.get(`${apiUrl}/api/contact`, config),
      ])

      setProjects(projectsRes.data.data || projectsRes.data)
      setSkills(skillsRes.data.data || skillsRes.data)
      setMessages(messagesRes.data.data || messagesRes.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Failed to load data')
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    toast.success('Logged out successfully')
    navigate('/admin/login')
  }

  const handleProjectSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const config = { headers: { Authorization: `Bearer ${token}` } }
      const apiUrl = import.meta.env.VITE_API_URL || ''
      
      const data = {
        ...projectForm,
        technologies: projectForm.technologies.split(',').map(t => t.trim()),
      }

      if (editingProject) {
        await axios.put(`${apiUrl}/api/projects/${editingProject._id}`, data, config)
        toast.success('Project updated successfully')
      } else {
        await axios.post(`${apiUrl}/api/projects`, data, config)
        toast.success('Project created successfully')
      }
      
      setShowProjectModal(false)
      setProjectForm({ title: '', description: '', image: '', technologies: '', category: 'Full Stack', liveUrl: '', githubUrl: '' })
      setEditingProject(null)
      fetchData()
    } catch (error) {
      toast.error('Operation failed')
      console.error(error)
    }
  }

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return
    
    try {
      const token = localStorage.getItem('token')
      const config = { headers: { Authorization: `Bearer ${token}` } }
      const apiUrl = import.meta.env.VITE_API_URL || ''
      await axios.delete(`${apiUrl}/api/projects/${id}`, config)
      toast.success('Project deleted successfully')
      fetchData()
    } catch (error) {
      toast.error('Failed to delete project')
    }
  }

  const handleSkillSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const config = { headers: { Authorization: `Bearer ${token}` } }
      const apiUrl = import.meta.env.VITE_API_URL || ''

      if (editingSkill) {
        await axios.put(`${apiUrl}/api/skills/${editingSkill._id}`, skillForm, config)
        toast.success('Skill updated successfully')
      } else {
        await axios.post(`${apiUrl}/api/skills`, skillForm, config)
        toast.success('Skill created successfully')
      }
      
      setShowSkillModal(false)
      setSkillForm({ name: '', category: 'Frontend', level: 50 })
      setEditingSkill(null)
      fetchData()
    } catch (error) {
      toast.error('Operation failed')
    }
  }

  const handleDeleteSkill = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return
    
    try {
      const token = localStorage.getItem('token')
      const config = { headers: { Authorization: `Bearer ${token}` } }
      const apiUrl = import.meta.env.VITE_API_URL || ''
      await axios.delete(`${apiUrl}/api/skills/${id}`, config)
      toast.success('Skill deleted successfully')
      fetchData()
    } catch (error) {
      toast.error('Failed to delete skill')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold gradient-text">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <nav className="space-y-2">
                {[
                  { id: 'overview', label: 'Overview', icon: FaChartBar },
                  { id: 'projects', label: 'Projects', icon: FaProjectDiagram },
                  { id: 'skills', label: 'Skills', icon: FaCog },
                  { id: 'messages', label: 'Messages', icon: FaEnvelope },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-500 text-white'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <tab.icon />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="loading-spinner"></div>
              </div>
            ) : (
              <>
                {/* Overview */}
                {activeTab === 'overview' && (
                  <div className="grid md:grid-cols-3 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Total Projects</p>
                          <h3 className="text-3xl font-bold gradient-text">{projects.length}</h3>
                        </div>
                        <FaProjectDiagram size={40} className="text-primary-500" />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Skills</p>
                          <h3 className="text-3xl font-bold gradient-text">{skills.length}</h3>
                        </div>
                        <FaCog size={40} className="text-purple-500" />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Messages</p>
                          <h3 className="text-3xl font-bold gradient-text">{messages.length}</h3>
                        </div>
                        <FaEnvelope size={40} className="text-pink-500" />
                      </div>
                    </motion.div>
                  </div>
                )}

                {/* Projects */}
                {activeTab === 'projects' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold">Projects</h2>
                      <button
                        onClick={() => setShowProjectModal(true)}
                        className="btn-primary flex items-center gap-2"
                      >
                        <FaPlus /> Add Project
                      </button>
                    </div>

                    <div className="space-y-4">
                      {projects.map((project) => (
                        <div
                          key={project._id}
                          className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                        >
                          <div>
                            <h3 className="font-semibold">{project.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{project.category}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setEditingProject(project)
                                setProjectForm({
                                  ...project,
                                  technologies: project.technologies.join(', '),
                                })
                                setShowProjectModal(true)
                              }}
                              className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(project._id)}
                              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {activeTab === 'skills' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold">Skills</h2>
                      <button
                        onClick={() => setShowSkillModal(true)}
                        className="btn-primary flex items-center gap-2"
                      >
                        <FaPlus /> Add Skill
                      </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      {skills.map((skill) => (
                        <div
                          key={skill._id}
                          className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold">{skill.name}</span>
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  setEditingSkill(skill)
                                  setSkillForm(skill)
                                  setShowSkillModal(true)
                                }}
                                className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                              >
                                <FaEdit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteSkill(skill._id)}
                                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                              >
                                <FaTrash size={14} />
                              </button>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-primary-500 to-purple-600"
                                style={{ width: `${skill.level}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{skill.level}%</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{skill.category}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Messages */}
                {activeTab === 'messages' && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-6">Contact Messages</h2>
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message._id}
                          className={`p-4 border rounded-lg ${
                            message.status === 'unread'
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold">{message.name}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{message.email}</p>
                            </div>
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${
                                message.status === 'unread'
                                  ? 'bg-primary-500 text-white'
                                  : 'bg-gray-200 dark:bg-gray-700'
                              }`}
                            >
                              {message.status}
                            </span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">{message.message}</p>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(message.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Project Modal */}
      {showProjectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-2xl font-bold mb-4">
              {editingProject ? 'Edit Project' : 'Add Project'}
            </h3>
            <form onSubmit={handleProjectSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={projectForm.title}
                onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <textarea
                placeholder="Description"
                value={projectForm.description}
                onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                required
                rows="3"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              ></textarea>
              <input
                type="text"
                placeholder="Image URL"
                value={projectForm.image}
                onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <input
                type="text"
                placeholder="Technologies (comma-separated)"
                value={projectForm.technologies}
                onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <select
                value={projectForm.category}
                onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              >
                <option>Full Stack</option>
                <option>Frontend</option>
                <option>Backend</option>
                <option>Mobile</option>
              </select>
              <input
                type="url"
                placeholder="Live URL"
                value={projectForm.liveUrl}
                onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <input
                type="url"
                placeholder="GitHub URL"
                value={projectForm.githubUrl}
                onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <div className="flex gap-4">
                <button type="submit" className="flex-1 btn-primary">
                  {editingProject ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowProjectModal(false)
                    setEditingProject(null)
                    setProjectForm({ title: '', description: '', image: '', technologies: '', category: 'Full Stack', liveUrl: '', githubUrl: '' })
                  }}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Skill Modal */}
      {showSkillModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold mb-4">
              {editingSkill ? 'Edit Skill' : 'Add Skill'}
            </h3>
            <form onSubmit={handleSkillSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Skill Name"
                value={skillForm.name}
                onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <select
                value={skillForm.category}
                onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              >
                <option>Frontend</option>
                <option>Backend</option>
                <option>Database</option>
                <option>Tools</option>
              </select>
              <div>
                <label className="block mb-2">Level: {skillForm.level}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skillForm.level}
                  onChange={(e) => setSkillForm({ ...skillForm, level: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div className="flex gap-4">
                <button type="submit" className="flex-1 btn-primary">
                  {editingSkill ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSkillModal(false)
                    setEditingSkill(null)
                    setSkillForm({ name: '', category: 'Frontend', level: 50 })
                  }}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
